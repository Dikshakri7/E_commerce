function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
  
    if (user === "admin" && pass === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      alert("Login successful!");
      window.location.href = "index.html";
    } else {
      document.getElementById("login-message").textContent = "Invalid credentials.";
    }
  }
  