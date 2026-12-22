import { getCart, saveCart, clearCart } from "./storage.js";

let products = null;

const cartItems = document.getElementById("bag");
const emptyState = document.getElementById("cart-empty");
const orderSummary = document.getElementById("order-summary");
const cartCount = document.getElementById("cart-count-detail");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout");
const confirmation = document.getElementById("order-confirmation");
const bagCounts = document.querySelectorAll('.bag-count');
 
// function to round numbers into two decimals
function money(amount) {
  return "$" + Number(amount).toFixed(2);
}

//Export function that set each cart item. 
export function setProducts(list) {
  products = list;
    const cart = getCart();
    const valid = cart.filter((item) => products.some((p) => p.id === item.id));
    if (valid.length !== cart.length) saveCart(valid);
render();
}

// function that updates the cart items
function updateBagCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  bagCounts.forEach((item) => {
    item.textContent = item.closest("nav") ? `(${count})` : count;
  });
}

// Export function setQuantity through id and quantity
export function setQuantity(id, quantity) {
    const cart = getCart();
    saveCart(
    quantity > 0
    ? cart.map((item) => ( item.id === id ? { ...item, quantity } : item ))
    : cart.filter((item) => item.id !== id)  
  );
} 

// function that creates list of each product in the cart.
function createCartRow({ product, quantity }) {
  return `
    <article class="cart-item">
      <img src="${product.thumbnail}" alt="${product.title}">
      <div class="cart-item-body">
        <h3>${product.title}</h3>
        <span>${product.category}</span>
        <strong>${money(product.price)}</strong>
        <div class="quantity">
          <button type="button" data-action="decrease" data-id="${product.id}">-</button>
          <span>${quantity}</span>
          <button type="button" data-action="increase" data-id="${product.id}">+</button>
          <button type="button" data-action="remove" data-id="${product.id}">Remove</button>
        </div>
      </div>
    </article>`;
}

// function render cart content (aside div)
export function render() {
  if(!products) return;

  const rows = getCart()
  .map((item) => ({ product: products.find((p) => p.id === item.id), quantity: item.quantity }))
  .filter(row => row.product);
 
  emptyState.hidden = rows.length > 0;
  orderSummary.hidden = rows.length === 0;
  cartItems.innerHTML = rows.map(createCartRow).join("");
  cartCount.textContent = rows.reduce((sum, row) => sum + row.quantity, 0);
  cartTotal.textContent = money(rows.reduce((sum, row) => sum + row.product.price * row.quantity, 0));
}

// function shows hidden div with a confirmation
export function handleCheckout() {
  if (getCart().length === 0) 
    return;
    confirmation.hidden = false;
    confirmation.innerHTML = `
    <div class="success-panel">
      <h2>&#10003; Thank you for your order!</h2>
      <p>Your purchase is complete. No payment has been processed.</p>
    </div>`;
    clearCart();
}

// Check cart-clicks function (buttons)
function handleCartClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const item = getCart().find((i) => i.id === id);
  if (!item) return;
  
  const {action} = button.dataset;
  if (action === "increase") setQuantity(id, item.quantity + 1);
  if (action === "decrease") setQuantity(id, item.quantity - 1);
  if (action === "remove") setQuantity (id, 0);
}
 
// EventListeners for cart (vid 'cart: changed' upptaderas räknaren och korgen)
window.addEventListener('cart:changed', () => {
  updateBagCount();
  render();
});

cartItems.addEventListener("click", handleCartClick);
checkoutBtn.addEventListener("click", handleCheckout);

updateBagCount();
 
