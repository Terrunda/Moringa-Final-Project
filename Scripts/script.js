ocument.addEventListener("DOMContentLoaded", () => {
  const user = localStorage.getItem("habittracker.user");
  const display = document.getElementById("username-display");

  if (!user) {
    // If no one is logged in, go back to login page
    window.location.href = "LoginPage.html";
    return;
  }

  display.textContent = user;

  // Optional logout button
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("habittracker.user");
      window.location.href = "LoginPage.html";
    });
  }
});