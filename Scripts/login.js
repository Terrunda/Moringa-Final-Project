document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const message = document.getElementById("login-message");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

   
    const validUser = "admin";
    const validPass = "12345";

    if (username === validUser && password === validPass) {
      message.style.color = "green";
      message.textContent = "Login successful! Redirecting...";

  
      localStorage.setItem("habittracker.user", username);
7
      setTimeout(() => {
        window.location.href = "MainPage.html";
      }, 1000);
    } else {
      message.style.color = "red";
      message.textContent = "Invalid username or password.";
    }
  });
});