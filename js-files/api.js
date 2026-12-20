const API = "https://dummyjson.com/products"; 
 
// GET METHOD: Fetch all the products urls with async/await, try/catch and response.ok for error handling
export async function fetchAllProducts(id) {
  const urls = [
    `${API}/category/groceries`,
    `${API}/category/kitchen-accessories`,
  ];
 
  try {
    const responses = await Promise.all(urls.map((url) => fetch(url)));
 
    responses.forEach((res) => {
      if (!res.ok) {
        throw new Error(`Error with fetching: ${res.url} (${res.status})`);
      }
    });
 
    const [groceries, accessories] = await Promise.all(
      responses.map((res) => res.json())
    );
 
    return {
      groceries: groceries.products,
      accessories: accessories.products,
    };

  } catch (error) {
    console.error("Something went wrong:", error);
    throw error;
  }
}
 
// Export function POST METHOD with async/await and ok.response (parameter:product)
export async function createProduct(product) {
  const response = await fetch(`${API}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),

  });

  if (!response.ok) 

    throw new Error(`Could not create product (${response.status})`);

  return response.json();
}
 
// Export function PUT METHOD with async/await and ok.response (parameter: id, changes)
export async function updateProduct(id, changes) {
  const response = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });

  if (!response.ok) 
    throw new Error(`Could not update product ${id} (${response.status})`);

  return response.json();
}
 
// Export function DELETE METHOD with async/await and ok.response (parameter: id)
export async function deleteProduct(id) {
  const response = await fetch(`${API}/${id}`, { method: "DELETE" });

  if (!response.ok) 
    throw new Error(`Could not delete product ${id} (${response.status})`);

  return response.json();
}