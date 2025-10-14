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

    localStorage.setItem("habittracker.user", username);
    localStorage.setItem("habittracker.password", password);

    message.style.color = "green";
    message.textContent = "Signup successful! Redirecting...";

    setTimeout(() => {
      window.location.href = "MainPage.html";
    }, 1200);
  });
});
