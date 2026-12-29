// Tells Bing and other IndexNow search engines that pages changed. Google doesn't use IndexNow.
// Run AFTER the new build is live: npm run indexnow
const site = 'https://fryit.pk';
const key = '0bde7fe9cdb9f7453c0989aade4aeb95'; // public by design; must match public/<key>.txt

const get = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} returned ${res.status}. Upload the new build first.`);
  return res.text();
};

if ((await get(`${site}/${key}.txt`)).trim() !== key) throw new Error('The live key file does not match.');
const urlList = [...(await get(`${site}/sitemap.xml`)).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
if (!res.ok) throw new Error(`IndexNow returned ${res.status}: ${await res.text()}`);
console.log(`IndexNow accepted ${urlList.length} URLs (${res.status}).`);
