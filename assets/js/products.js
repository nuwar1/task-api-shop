const getProducts = async (page) => {
    const skip = (page-1)*10;
    const response = await fetch(`https://dummyjson.com/products?limit=10&skip=${skip}`);
    if(response.status == 200)
        return response;
}

let pageProducts = [];
const displayProducts = async (page=1) => {
    const response = await getProducts(page);
    const data = await response.json();
    const products = data.products;
    pageProducts = data.products;
    const numberOfPages = Math.ceil(data.total/10);
    const result = products.map(product => {
        return `<tr>
                    <td scope="col">${product.id}</td>
                    <td scope="col">${product.title}</td>
                    <td scope="col">${product.price}</td>
                    <td scope="col">
                        <img
                            src="${product.thumbnail}"
                            alt="${product.title}"
                            class="img-thumbnail"
                            style="width:64px;height:64px;object-fit:cover;"
                        >
                    </td>
                    <td scope="col">
                      <div class="d-flex gap-2">
                        <a class="btn btn-outline-primary" href="./details.html?productId=${product.id}">Details</a>
                        <button class="btn btn-outline-danger" onclick=deleteProduct("${product.id}")>Delete</button>
                      </div>
                    </td>
                </tr>`
    }).join(" ");

    document.querySelector(".product-data").innerHTML = result;
}
displayProducts(1);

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

let currentList = [];     
let currentPage = 1;

const renderPage = (page = 1) => {
  currentPage = page;
  const numberOfPages = Math.ceil(currentList.length / 10);
  const start = (page - 1) * 10;
  const view = currentList.slice(start, start + 10);

  const rows = view.map(product => `
    <tr>
      <td scope="col">${product.id}</td>
      <td scope="col">${product.title}</td>
      <td scope="col">${product.price}</td>
      <td scope="col">
        <img src="${product.thumbnail}" alt="${product.title}"
             class="img-thumbnail" style="width:64px;height:64px;object-fit:cover;">
      </td>
      <td scope="col">
        <div class="d-flex gap-2">
          <a class="btn btn-outline-primary" href="./details.html?productId=${product.id}">Details</a>
          <button class="btn btn-outline-danger" onclick=deleteProduct("${product.id}")>Delete</button>
        </div>
      </td>
    </tr>
  `).join(" ");
  document.querySelector(".product-data").innerHTML = rows;

  let paginationLink = ``;
  if (page > 1) {
    paginationLink += `<li class="page-item"><button class="page-link" onclick="renderPage(${page-1})">Previous</button></li>`;
  } else {
    paginationLink += `<li class="page-item"><button class="page-link" disabled>Previous</button></li>`;
  }
  for (let i = 1; i <= numberOfPages; i++) {
    if (i === 1 || i === numberOfPages || (i > page - 2 && i < page + 2)) {
      paginationLink += `<li class="page-item"><button class="page-link ${i===page?"active":""}" onclick="renderPage(${i})">${i}</button></li>`;
    }
  }
  if (page < numberOfPages) {
    paginationLink += `<li class="page-item"><button class="page-link" onclick="renderPage(${page+1})">Next</button></li>`;
  } else {
    paginationLink += `<li class="page-item"><button class="page-link" disabled>Next</button></li>`;
  }
  document.querySelector(".pagination").innerHTML = paginationLink;
};
window.renderPage = renderPage;

let allProducts = [];
const preloadAllProducts = async () => {
  const chunk = 100;
  const first = await fetch(`https://dummyjson.com/products?limit=${chunk}&skip=0`).then(r => r.json());
  const total = first.total;

  allProducts = first.products.slice(); 
  const requests = [];
  for (let skip = chunk; skip < total; skip += chunk) {
    requests.push(
      fetch(`https://dummyjson.com/products?limit=${chunk}&skip=${skip}`).then(r => r.json())
    );
  }

  const pages = await Promise.all(requests);
  pages.forEach(p => { allProducts = allProducts.concat(p.products); }); 
  currentList = allProducts.slice(); 
  renderPage(1);   
};
preloadAllProducts();     

const searchInput = document.querySelector(".search-input");

searchInput.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase().trim();
  const base = allProducts.length ? allProducts : pageProducts; 
  currentList = q ? base.filter(p => p.title.toLowerCase().includes(q)) : base.slice();
  renderPage(1);
});

const deleteProduct = (id) => {
    Swal.fire({
        title: "Do you want to save the changes?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Save",
        denyButtonText: `Don't save`
    }).then(async (result) => {
        if (result.isConfirmed) {
            const response = await fetch(`https://dummyjson.com/products/${id}`, {
                method: 'DELETE',
            })
            if (response.status == 200) {
                Swal.fire("Product Deleted", "", "success");
            }

        } else if (result.isDenied) {
            Swal.fire("Changes are not saved", "", "info");
        }
    });
}
deleteProduct;

const formSelect = document.querySelector(".form-select");

formSelect.addEventListener("change", () => { 
  const val = formSelect.value;                 
  let sortList = (allProducts.length ? allProducts : pageProducts).slice();

  if (val === "title-asc") {
    sortList.sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
  } else if (val === "title-desc") {
    sortList.sort((a, b) => b.title.localeCompare(a.title, undefined, { sensitivity: "base" }));
  } else if (val === "price-asc") {
    sortList.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
  } else if (val === "price-desc") {
    sortList.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
  } else {
    sortList = (allProducts.length ? allProducts : pageProducts).slice();
  }

  currentList = sortList;   
  renderPage(1);           
});
