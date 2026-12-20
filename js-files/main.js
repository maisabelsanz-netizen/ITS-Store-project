import { fetchAllProducts } from "./api.js";
import { addToCart, getLocalProducts } from "./storage.js";
import { setProducts } from "./cart.js"
import { initAdmin, startEdit, removeProduct } from "./admin.js";

const products = [];
let messageTimeout;

const productContainer = document.getElementById("product-list");
const searchInput = document.getElementById("search");
const filterCategory = document.getElementById("category");
const sortPrice = document.getElementById("sort");
const resultCount = document.getElementById("result-count");
const message = document.getElementById("cart-message");

//Function dislays message with Settimeout
function showMessage(text) {
    message.textContent = text;
    message.hidden = false;
    clearTimeout(messageTimeout);
    messageTimeout = setTimeout(() => (message.hidden = true), 3000);
}

// Function with search, filter and sort products (filter panel)
function updatedCatalogue() {
    const searchText = searchInput.value.trim().toLowerCase();
    const category = filterCategory.value;
    const sort = sortPrice.value;

    let result = products.filter(product => {
        const equalSearch = product.title.toLowerCase().includes(searchText);
        const equalCategory = category === 'all' || product.category === category;
        return equalSearch && equalCategory;
    });

    if (sort === 'low') {
        result = result.toSorted((a, b) => a.price - b.price);
    } else if (sort === 'high') {
        result = result.toSorted((a, b) => b.price - a.price);
    }
    displayProducts(result);
}

// Function that display list of products by length
function displayProducts(list) {
    productContainer.innerHTML = '';
    resultCount.textContent = `(${list.length})`;

    if (list.length === 0) {
        productContainer.innerHTML = '<p>No products available.</p>';
        return;
    }    
    list.forEach((product) => productContainer.append(productCard(product)));               
}

// Function create card for each product (div)
function productCard(product) {
    const card = document.createElement('div');
    card.className = 'product';
    card.innerHTML = `
        <button type="button" class="add">+Add</button>
        <img src="${product.thumbnail}" alt="${product.title}">
        <h2>${product.title}</h2>
        <p class="price">Price: $${product.price}</p>    
        <a href="#product-form" class="edit">Edit</a>
        <button type="button" class="delete">Delete</button>
    `;
    card.querySelector(".add").addEventListener('click', () => {
        addToCart(product.id);
        showMessage('Added to your cart!');
    });
    card.querySelector('.edit').addEventListener('click', () => startEdit(product));
    card.querySelector('.delete').addEventListener('click', () => removeProduct(product));
    return card;
}

// Eventlisteners
searchInput.addEventListener('input', updatedCatalogue);
filterCategory.addEventListener('change', updatedCatalogue);
sortPrice.addEventListener('change', updatedCatalogue);

// Initialize admin panel with products, refresh function and showMessage function
initAdmin({
    products, 
    refresh : () => { 
    updatedCatalogue();
    setProducts(products);
    },
    showMessage,
});

// start fetching products from API and localStorage
fetchAllProducts()
    .then((data) => {
        products.push(...data.groceries, ...data.accessories, ...getLocalProducts());
        setProducts(products);
        updatedCatalogue();
    })
    .catch((error) => {
        console.error("Fetch failed:", error);
        productContainer.innerHTML = "<p>Could not load products.</p>";
});

