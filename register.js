// After successful registration
localStorage.setItem("isLoggedIn", "true");
localStorage.setItem("username", newUsername); // save registered name
window.location.href = "index.html"; // or homepage
