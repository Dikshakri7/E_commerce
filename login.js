// login.js
document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const matchedUser = users.find(u => u.email === email && u.password === password);
  
    if (matchedUser) {
      // Save login status
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", matchedUser.username); // if you want to show welcome
      alert("Login successful!");
      window.location.href = "index.html";
    } else {
      alert("Invalid credentials!");
    }
  });
  