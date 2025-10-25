const createProduct = document.querySelector(".add-product");
createProduct.addEventListener("submit", async(e) => {
    e.preventDefault();
    const product = {
        id: createProduct.name.value,
        title: createProduct.title.value,
        price:createProduct.price.value
    }
    const response = await fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
    });
    console.log(response.status)
});