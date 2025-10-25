const getDetails = async() =>{
    const params = new URLSearchParams(window.location.search);
    const id = params.get("productId")
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await response.json();

    document.querySelector(".product-details .title").textContent = data.title;
    document.querySelector(".product-details .category").textContent = data.category;
    document.querySelector(".product-details .brand").textContent = data.brand;
    document.querySelector(".product-details .price").textContent = data.price;
    document.querySelector(".product-details .discount").textContent = data.discountPercentage;
    document.querySelector(".product-details .rating").textContent = data.rating;
    document.querySelector(".product-details .stock").textContent = data.stock;  
    document.querySelector(".product-img").innerHTML = `
    <img class="img-fluid" src="${data.images[0]}" alt="">
    `
    document.querySelector(".product-description").textContent = data.description;  

}
getDetails();


const getReviews = async () =>{
    const params = new URLSearchParams(window.location.search);
    const id = params.get("productId")
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await response.json();
    const reviews = data.reviews;
    const result = reviews.map(review=> {
        return `<table class="table review-table">
                    <tr>
                        <td class="fw-bold" style="width: 25%;">${review.reviewerName}</td>
                        <td style="width: 75%;">
                            <p class="text-secondary">${new Date(review.date).toLocaleDateString()}</p>
                            <p>Rating: ${review.rating}</p>
                            <p>Comment: ${review.comment}</p>
                        </td>
                    </tr>
                </table>`
    }).join(" ");

    if (!reviews.length) {
    document.querySelector(".reviews").innerHTML = `
      <div><p class="text-secondary">No reviews yet.</p></div>`;
    return;
  }

    document.querySelector(".reviews").innerHTML = result;
}
getReviews();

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