const CART_KEY = "cart";
const PRODUCTS_KEY = "localProducts";

// Function that reads array of products i localStorage
function read(key) {
    try {
        const stored = JSON.parse(localStorage.getItem(key));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

// Export function that fetch card items 
export function getCart() {
    return read(CART_KEY);
}

// Export function saveCart with localStorage
export function saveCart (cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.dispatchEvent(new Event('cart:changed'));
}

// Export function for form CRUD operations 
export function getLocalProducts() {
    return read(PRODUCTS_KEY);
}

export function saveLocalProducts(list) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
}

// Function that push products to cart div
export function addToCart(id) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (item) item.quantity += 1;
    else cart.push({id, quantity: 1});
    saveCart(cart);
}
// Function that cleans the cart div
export function clearCart() {
    saveCart([]);
}