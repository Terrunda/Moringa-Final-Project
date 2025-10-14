document.getElementById("login-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "admin" && password === "1234") {
    localStorage.setItem("habittracker.user", username);

    window.location.href = "HTMLDocuments/MainPage.html";
  } else {
    document.getElementById("login-message").textContent =
      "Invalid username or password.";
  }
});