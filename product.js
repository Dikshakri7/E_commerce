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
  
  
  const productId = localStorage.getItem("selectedProductId");
  const detailDiv = document.getElementById("product-detail");
  
  if (!productId) {
    detailDiv.innerHTML = "<p>No product selected.</p>";
  } else {
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then(res => res.json())
      .then(product => {
        detailDiv.innerHTML = `
          <img src="${product.image}" alt="${product.title}">
          <h3>${product.title}</h3>
          <p><strong>₹${Math.round(product.price * 85)}</strong></p>
          <p>${product.description}</p>
          <p><em>Category: ${product.category}</em></p>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
      })
      .catch(err => {
        detailDiv.innerHTML = "<p>Error loading product details.</p>";
      });
  }
  
  function addToCart(id) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
  }
  