document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signup-form");
  const message = document.getElementById("signup-message");


  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
      message.style.color = "red";
      message.textContent = "Please fill in all fields.";
      return;
    }

    const validUser = "admin";
    const validPass = "12345";


    if (username === validUser && password === validPass) {
      message.style.color = "green";
      message.textContent = "Signup successful! Redirecting...";

      localStorage.setItem("habittracker.user", username);

    
      setTimeout(() => {
        window.location.href = "../HTML-Documents/MainPage.html"; 
      }, 1000);
    } else {
      message.style.color = "red";
      message.textContent = "Invalid username or password.";
    }
  });
});
