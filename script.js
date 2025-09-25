const productContainer = document.getElementById("product-container");
const categoryFilter = document.getElementById("categoryFilter");

let allProducts = [];

async function fetchProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();
  allProducts = data;
  displayProducts(data);
}

function displayProducts(products) {
  productContainer.innerHTML = "";
  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>₹${Math.round(product.price * 85)}</p>
      <button onclick="viewProduct(${product.id})">View</button>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productContainer.appendChild(card);
  });
}

function viewProduct(id) {
  localStorage.setItem("selectedProductId", id);
  window.location.href = "product.html";
}

function addToCart(id) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

async function fetchCategories() {
  const res = await fetch("https://fakestoreapi.com/products/categories");
  const categories = await res.json();
  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.innerText = category;
    categoryFilter.appendChild(option);
  });
}

categoryFilter.addEventListener("change", () => {
  const selected = categoryFilter.value;
  if (selected === "all") {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === selected);
    displayProducts(filtered);
  }
});

fetchProducts();
fetchCategories();
