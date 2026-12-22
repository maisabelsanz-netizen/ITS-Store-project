import { createProduct, updateProduct, deleteProduct } from "./api.js";
import { saveLocalProducts } from "./storage.js";
import { handleCheckout } from "./cart.js";

//Shared variables for initAdmin (CRUD form)
let products, refresh, showMessage; 
let editingId = null; 

const form = document.getElementById("product-form");
const titleInput = document.getElementById("title");
const priceInput = document.getElementById("number");
const imageInput = document.getElementById("image");
const submitBtn = document.getElementById("submit-btn");

//Function that saves new data into products(LocalStorage), avslutar redigeringsläget, tömmer förmularet och
//anropar refresh() för att rita om listan, sist visar meddelande
function done(text) {
    saveLocalProducts(products.filter((p) => p.local));
    editingId = null;
    form.reset();
    submitBtn.textContent = "Add product";
    refresh();
    showMessage(text);
}

// visar formuläret, sparar product med id, fyller o fälten med dess värdebn
//och byter knapptexten med "savechanges"
export function startEdit(product) {
    form.hidden = false;
    editingId = product.id;
    titleInput.value = product.title;
    priceInput.value = product.price;
    imageInput.value = product.thumbnail;
    submitBtn.textContent = "Save changes";
}
// Function som tar bort producter med API:funktioner from api.js
//anväder methoder splice() och indexOf 
export async function removeProduct(product) {
    try {
        if (!product.local) await deleteProduct(product.id);
        products.splice(products.indexOf(product), 1);
        done("Product deleted!");
    } catch (error) {
        showMessage(`Something went wrong: ${error.message}`);
    }
}

export function initAdmin(options) {
    ({ products, refresh, showMessage } = options);

    form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const price = Number(priceInput.value);
    const thumbnail = imageInput.value.trim();

    try {
        if (editingId === null) {
            await createProduct({ title, price, thumbnail });
            products.push({ id: Date.now(), title, price, thumbnail, category: "groceries", local: true });
            done("Product added!");
        } else {
            const product = products.find((p) => p.id === editingId);
            const changes = { title, price, thumbnail };
            if (!product.local) await updateProduct(editingId, changes);
            saveLocalProducts();
            handleCheckout();
            Object.assign(product, changes);
            done("Product updated!");
        }
    } catch (error) {
        showMessage(`Something went wrong: ${error.message}`);
    }
});
}



