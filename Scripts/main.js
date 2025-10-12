
document.addEventListener("DOMContentLoaded", () => {
  // DOM references
  const habitForm = document.getElementById("habit-form");
  const habitInput = document.getElementById("habit-input");
  const habitList = document.getElementById("habit-list");
  const totalHabitsDisplay = document.getElementById("total-habits");
  const completedHabitsDisplay = document.getElementById("completed-habits");
  const logoutBtn = document.getElementById("logout-btn");


  const currentUser = localStorage.getItem("habittracker.user");
  if (!currentUser) {
    alert("You are not logged in. Redirecting to login page...");
    window.location.href = "Signup.html"; // adjust name if different
  }
