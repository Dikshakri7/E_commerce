// 🚫 Redirect if not logged in
// ✅ Check login
if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login first!");
    window.location.href = "login.html";
  }
  
  // 🔐 Logout function
  function logout() {
    localStorage.clear();
    alert("Logged out!");
    window.location.href = "login.html";
  }
  
  
  const productGrid = document.getElementById("product-grid");
  
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(products => {
      products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
          <img src="${product.image}" alt="${product.title}">
          <h3>${product.title}</h3>
          <p>₹${Math.round(product.price * 85)}</p>
          <button onclick="viewDetails(${product.id})">View</button>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productGrid.appendChild(card);
      });
    });
  
  function viewDetails(id) {
    localStorage.setItem("selectedProductId", id);
    window.location.href = "product.html";
  }
  
  function addToCart(id) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
  }
  