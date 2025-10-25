let allProducts = [];

const getCategoryProducts = async () => {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("productCategory");
  if (!category) return;
  const response = await fetch(`https://dummyjson.com/products/category/${category}`);
  const data = await response.json();
  const products = data.products;
  allProducts = products;
  const result = products.map(product => {
    return `<div class="col-md-3 py-3">
    <div class="card" style="width: 18rem;">
      <img src="${product.thumbnail}" class="img-fluid" alt="${product.title}">
      <div class="card-body">
        <h5 class="card-title mb-4">${product.title}</h5>
        <p class="card-text">${product.description}</p>
        <div class="d-flex align-items-center mb-2 gap-3">
          <small class="text-secondary">Price: ${product.price}$</small>
          <small class="text-secondary">Rating: ${product.rating}</small>
        </div>
        <a class="text-decoration-underline" href="./details.html?productId=${product.id}">More</a>
      </div>
    </div>
  </div>`
  }).join(" ");

  document.querySelector(".category-name").innerHTML = `<h2 class="text-capitalize text-center py-3">${category}</h2>`
  document.querySelector(".category-section .row").innerHTML = result;
}
getCategoryProducts();

const searchInput = document.querySelector(".search-input");

searchInput.addEventListener("input", () => {
  const filterText = searchInput.value.toLowerCase();
  const filteredProducts = allProducts.filter((product) => {
    return product.title.toLowerCase().includes(filterText);
  });
  const result = filteredProducts.map((product) => {
    return `<div class="col-md-3 py-3">
    <div class="card" style="width: 18rem;">
      <img src="${product.thumbnail}" class="img-fluid" alt="${product.title}">
      <div class="card-body">
        <h5 class="card-title mb-4">${product.title}</h5>
        <p class="card-text">${product.description}</p>
        <div class="d-flex align-items-center mb-2 gap-3">
          <small class="text-secondary">Price: ${product.price}$</small>
          <small class="text-secondary">Rating: ${product.rating}</small>
        </div>
        <a class="text-decoration-underline" href="./product.html?productId=${product.id}">More</a>
      </div>
    </div>
  </div>`
  }).join(" ");

  document.querySelector(".category-section .row").innerHTML = result;
})

const getCategoryList = async () => {
  const response = await fetch("https://dummyjson.com/products/category-list");
  const data = await response.json();
  const result = data.map(category => {
    return `
        <li><a class="dropdown-item" href="./categories.html?productCategory=${category}">${category}</a></li>
        `
  }).join(" ");

  document.querySelector(".dropdown-menu").innerHTML = result;
}
getCategoryList();