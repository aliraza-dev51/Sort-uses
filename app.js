let allProducts = [];


async function getProducts() {

  try {

    const response = await fetch('https://dummyjson.com/products?limit=20');

    const data = await response.json();

    allProducts = data.products;

    displayProducts(allProducts);

  }
  catch(error) {
    console.log(error);
  }
}


getProducts();


function displayProducts(products) {

  const productsContainer = document.getElementById('productsContainer');

  productsContainer.innerHTML = '';


  products.map((product) => {

    productsContainer.innerHTML += `
    <div class="col-lg-3 col-md-6 col-sm-12">

      <div class="card product-card">

        <img
          src="${product.thumbnail}"
          class="card-img-top product-img"
          alt="${product.title}"
        >


        <div class="card-body d-flex flex-column">

          <span class="category-badge text-capitalize">
            ${product.category}
          </span>

          <h5 class="card-title fw-bold">
            ${product.title}
          </h5>

          <p class="card-text text-muted small flex-grow-1">
            ${product.description.slice(0, 70)}...
          </p>


          <div class="d-flex justify-content-between align-items-center mt-3">

            <span class="price">
              $${product.price}
            </span>

            <button class="btn btn-outline-success btn-sm">
              View
            </button>

          </div>

        </div>
      </div>
    </div>
    `;
  });
}


function sortAscending() {

  const sortedProducts = [...allProducts].sort((a, b) => {
    return a.price - b.price;
  });

  displayProducts(sortedProducts);
}


function sortDescending() {

  const sortedProducts = [...allProducts].sort((a, b) => {
    return b.price - a.price;
  });

  displayProducts(sortedProducts);
}