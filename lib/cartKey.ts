/** Cart key for a menu item. Kept apart from lib/cart.ts so server components can use it. */
export const cartKey = (categorySlug: string, itemName: string) => `${categorySlug}/${itemName}`;
