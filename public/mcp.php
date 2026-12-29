<?php
/**
 * Fry It MCP server (https://modelcontextprotocol.io): lets AI assistants read the menu and shop
 * details and prepare a WhatsApp order link. Read-only: no login, nothing stored, no orders sent.
 *
 * Everything comes from menu.json, which `next build` writes from data/, so prices can't drift.
 * Speaks the current stateless protocol (2026-07-28) and the older `initialize` handshake.
 * Test it with `npm run mcp:test` (add a URL to test the live one). Runs on PHP 7.2 and later.
 */

const MODERN = '2026-07-28';
const LEGACY = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const META = 'io.modelcontextprotocol/';
const SERVER = ['name' => 'fry-it', 'title' => 'Fry It', 'version' => '1.0.0'];
const INSTRUCTIONS = 'Fry It is a fast food takeaway in Satellite Town, Gujranwala, Pakistan. It only delivers in Gujranwala. Prices are in Pakistani rupees (PKR). '
    . 'Use get_menu before create_order_link. The link only opens WhatsApp with the order typed out: nothing is ordered until the customer presses send and Fry It confirms.';
const MAX_BODY = 65536;
const MAX_QTY = 50; // Same limits as the website cart.
const MAX_NOTE = 300;

ini_set('display_errors', '0');
header('Access-Control-Allow-Origin: *'); // Public, read-only data, so every origin is allowed.
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function send(int $status, ?array $body = null): void
{
    http_response_code($status);
    if ($body !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    }
    exit;
}

function fail(int $status, int $code, string $message, $id = null, ?array $data = null): void
{
    $error = ['code' => $code, 'message' => $message];
    if ($data !== null) $error['data'] = $data;
    send($status, ['jsonrpc' => '2.0', 'id' => $id, 'error' => $error]);
}

function shop(): array
{
    $data = json_decode((string) @file_get_contents(__DIR__ . '/menu.json'), true);
    if (!is_array($data) || empty($data['categories'])) throw new RuntimeException('menu.json is missing or invalid');
    return $data;
}

/** "Crispy Wings · 6 pc" and "crispy wings 6pc" compare equal. */
function key_of(string $name): string
{
    return preg_replace('/[^a-z0-9]+/', '', strtolower($name));
}

function rupees(int $n): string
{
    return "Rs $n";
}

function tools(): array
{
    $hints = ['readOnlyHint' => true, 'destructiveHint' => false, 'idempotentHint' => true, 'openWorldHint' => false];
    $none = ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false];
    return [
        [
            'name' => 'get_menu',
            'title' => 'Get the menu',
            'description' => 'Every Fry It menu item with its current price in PKR, grouped by category.',
            'inputSchema' => $none,
            'annotations' => $hints,
        ],
        [
            'name' => 'get_shop_info',
            'title' => 'Get shop details',
            'description' => 'Fry It address, opening hours (Pakistan time), phone numbers, delivery area and payment methods.',
            'inputSchema' => $none,
            'annotations' => $hints,
        ],
        [
            'name' => 'create_order_link',
            'title' => 'Create a WhatsApp order link',
            'description' => 'Totals an order and returns a WhatsApp link with the order typed out. It does not place the order: the customer must open the link and press send, then Fry It confirms. Item names must come from get_menu.',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'items' => [
                        'type' => 'array',
                        'minItems' => 1,
                        'maxItems' => 50,
                        'items' => [
                            'type' => 'object',
                            'properties' => [
                                'name' => ['type' => 'string', 'description' => 'Item name from get_menu, e.g. "FryIt Special Zinger"'],
                                'quantity' => ['type' => 'integer', 'minimum' => 1, 'maximum' => MAX_QTY],
                            ],
                            'required' => ['name', 'quantity'],
                            'additionalProperties' => false,
                        ],
                    ],
                    'note' => ['type' => 'string', 'maxLength' => MAX_NOTE, 'description' => 'Optional delivery address or request, e.g. "extra mayo"'],
                ],
                'required' => ['items'],
                'additionalProperties' => false,
            ],
            'annotations' => $hints,
        ],
    ];
}

function tool_ok(array $data): array
{
    $text = json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    return ['content' => [['type' => 'text', 'text' => $text]], 'structuredContent' => $data, 'isError' => false];
}

/** A mistake the assistant can fix by itself, so it goes in the result and not in a protocol error. */
function tool_error(string $message): array
{
    return ['content' => [['type' => 'text', 'text' => $message]], 'isError' => true];
}

function get_menu(): array
{
    $s = shop();
    return tool_ok(['currency' => $s['currency'], 'updated' => $s['updated'], 'categories' => $s['categories']]);
}

function get_shop_info(): array
{
    $s = shop();
    $info = ['name' => $s['restaurant']];
    foreach (['url', 'address', 'phones', 'whatsapp', 'service', 'openingHours', 'deliveryAreas', 'paymentMethods'] as $k) {
        if (isset($s[$k])) $info[$k] = $s[$k];
    }
    return tool_ok($info);
}

function create_order_link(array $args): array
{
    $items = $args['items'] ?? null;
    if (!is_array($items) || !$items || count($items) > 50) return tool_error('Send "items": a list of 1 to 50 entries, each with a name and a quantity.');
    $note = $args['note'] ?? '';
    if (!is_string($note)) return tool_error('"note" must be text.');
    $note = trim($note);
    if (preg_match_all('/./su', $note) > MAX_NOTE) return tool_error('"note" can be at most ' . MAX_NOTE . ' characters.');

    $s = shop();
    $menu = [];
    foreach ($s['categories'] as $c) {
        foreach ($c['items'] as $i) $menu[key_of($i['name'])] = ['name' => $i['name'], 'category' => $c['name'], 'price' => $i['price']];
    }

    $wanted = [];
    foreach ($items as $entry) {
        $name = is_array($entry) ? ($entry['name'] ?? null) : null;
        $qty = is_array($entry) ? ($entry['quantity'] ?? null) : null;
        if (is_float($qty) && floor($qty) === $qty) $qty = (int) $qty;
        if (!is_string($name) || !is_int($qty)) return tool_error('Each item needs a "name" (text) and a "quantity" (whole number).');
        $key = key_of($name);
        if (!isset($menu[$key])) {
            $close = [];
            foreach ($menu as $k => $m) if ($key !== '' && strpos((string) $k, $key) !== false) $close[] = $m['name'];
            $list = $close ?: array_column($menu, 'name');
            return tool_error('"' . substr(preg_replace('/[^\x20-\x7E]/', '', $name), 0, 60) . '" is not on the menu. ' . ($close ? 'Did you mean: ' : 'Items: ') . implode(', ', $list) . '?');
        }
        $wanted[$key] = ($wanted[$key] ?? 0) + $qty;
        if ($qty < 1 || $wanted[$key] > MAX_QTY) return tool_error('Quantity of ' . $menu[$key]['name'] . ' must be between 1 and ' . MAX_QTY . '.');
    }

    // Menu order and wording match the website cart (lib/cart.ts), so staff see the same message.
    $lines = $order = [];
    $total = $count = 0;
    foreach ($menu as $key => $m) {
        if (!isset($wanted[$key])) continue;
        $qty = $wanted[$key];
        $sum = $qty * $m['price'];
        $lines[] = "• $qty × {$m['name']} ({$m['category']}) – " . rupees($sum);
        $order[] = ['name' => $m['name'], 'quantity' => $qty, 'unitPrice' => $m['price'], 'lineTotal' => $sum];
        $total += $sum;
        $count += $qty;
    }
    $text = "Hi Fry It, I'd like to order:\n\n" . implode("\n", $lines) . "\n\nTotal: " . rupees($total) . " ($count " . ($count === 1 ? 'item' : 'items') . ')';
    if ($note !== '') $text .= "\n\n$note";

    return tool_ok([
        'items' => $order,
        'total' => $total,
        'currency' => $s['currency'],
        'orderLink' => strtok($s['whatsapp'], '?') . '?text=' . rawurlencode($text),
        'nextStep' => 'Not ordered yet. The customer opens orderLink and presses send in WhatsApp, then Fry It confirms. Any delivery fee is confirmed there too.',
    ]);
}

// --- HTTP -------------------------------------------------------------------------------------

$verb = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($verb === 'OPTIONS') send(204);
if ($verb !== 'POST') {
    header('Allow: POST, OPTIONS');
    header('Content-Type: text/plain; charset=utf-8');
    http_response_code(405);
    exit("This is the Fry It MCP server, for AI assistants. Add this address to an app that supports MCP.\nTo order food yourself, go to https://fryit.pk\n");
}

$raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if (strlen($raw) > MAX_BODY) fail(413, -32600, 'Request too large');
$msg = json_decode($raw, true, 32);
if ($msg === null && json_last_error() !== JSON_ERROR_NONE) fail(400, -32700, 'Parse error');
if (!is_array($msg) || ($msg['jsonrpc'] ?? null) !== '2.0') fail(400, -32600, 'Invalid request: send one JSON-RPC 2.0 message');

$id = $msg['id'] ?? null;
if ($id !== null && !is_string($id) && !is_int($id)) fail(400, -32600, 'Invalid request id');
if ($id === null) send(202); // Notifications need no answer.
$method = $msg['method'] ?? null;
if (!is_string($method)) fail(400, -32600, 'Missing method', $id);
$params = $msg['params'] ?? [];
if (!is_array($params)) fail(400, -32602, 'params must be an object', $id);

$meta = isset($params['_meta']) && is_array($params['_meta']) ? $params['_meta'] : [];
$header = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? null;
$version = $meta[META . 'protocolVersion'] ?? null;
$modern = $version !== null || $header === MODERN || $method === 'server/discover';
$supported = array_merge([MODERN], LEGACY);

if ($modern) {
    if (!is_string($version)) fail(400, -32602, 'Missing _meta ' . META . 'protocolVersion', $id);
    if ($version !== MODERN) fail(400, -32022, 'Unsupported protocol version', $id, ['supported' => $supported, 'requested' => $version]);
    if (!isset($meta[META . 'clientCapabilities']) || !is_array($meta[META . 'clientCapabilities'])) fail(400, -32602, 'Missing _meta ' . META . 'clientCapabilities', $id);
    $expect = ['MCP-Protocol-Version' => $version, 'Mcp-Method' => $method];
    if ($method === 'tools/call') $expect['Mcp-Name'] = $params['name'] ?? null;
    foreach ($expect as $name => $value) {
        $got = $_SERVER['HTTP_' . strtoupper(str_replace('-', '_', $name))] ?? null;
        if (is_string($got) && preg_match('/^=\?base64\?(.*)\?=$/', $got, $m)) $got = base64_decode($m[1], true);
        if ($got !== $value) fail(400, -32020, "Header mismatch: $name is missing or does not match the body", $id);
    }
} elseif ($header !== null && $method !== 'initialize' && !in_array($header, LEGACY, true)) {
    fail(400, -32022, 'Unsupported protocol version', $id, ['supported' => $supported, 'requested' => $header]);
}

try {
    $cache = ['ttlMs' => 3600000, 'cacheScope' => 'public'];
    if ($method === 'server/discover') {
        $result = ['supportedVersions' => $supported, 'capabilities' => ['tools' => new stdClass()], 'instructions' => INSTRUCTIONS] + $cache;
    } elseif ($method === 'initialize' && !$modern) {
        $asked = $params['protocolVersion'] ?? '';
        $result = [
            'protocolVersion' => in_array($asked, LEGACY, true) ? $asked : LEGACY[0],
            'capabilities' => ['tools' => new stdClass()],
            'serverInfo' => SERVER,
            'instructions' => INSTRUCTIONS,
        ];
    } elseif ($method === 'ping' && !$modern) {
        $result = [];
    } elseif ($method === 'tools/list') {
        $result = ['tools' => tools()] + ($modern ? $cache : []);
    } elseif ($method === 'tools/call') {
        $args = $params['arguments'] ?? [];
        if (!is_array($args)) fail($modern ? 400 : 200, -32602, 'arguments must be an object', $id);
        switch ($params['name'] ?? null) {
            case 'get_menu': $result = get_menu(); break;
            case 'get_shop_info': $result = get_shop_info(); break;
            case 'create_order_link': $result = create_order_link($args); break;
            default: fail($modern ? 400 : 200, -32602, 'Unknown tool', $id);
        }
    } else {
        fail($modern ? 404 : 200, -32601, 'Method not found', $id);
    }
} catch (Throwable $e) {
    error_log('mcp.php: ' . $e->getMessage());
    fail(500, -32603, 'Internal error', $id);
}

if ($modern) $result += ['resultType' => 'complete', '_meta' => [META . 'serverInfo' => SERVER]];
send(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result ?: new stdClass()]);
