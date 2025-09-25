// 🚫 Redirect if not logged in
if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login first!");
    window.location.href = "login.html";
  }
  
  const cartDiv = document.getElementById("cart-container");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    Promise.all(cart.map(id => fetch(`https://fakestoreapi.com/products/${id}`).then(res => res.json())))
      .then(products => {
        products.forEach(product => {
          const card = document.createElement("div");
          card.className = "product-card";
          card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>₹${Math.round(product.price * 85)}</p>
            <button onclick="removeFromCart(${product.id})">Remove</button>
          `;
          cartDiv.appendChild(card);
        });
      });
  }
  
  function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(pid => pid !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
  }
  