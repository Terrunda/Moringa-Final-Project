document.addEventListener("DOMContentLoaded", () => {
  const currentUser = localStorage.getItem("habittracker.user");
  if (!currentUser) {
    alert("You are not logged in. Redirecting...");
    window.location.href = "../index.html";
    return;
  }


  function Habit(name, description, startDate, completed = false) {
    this.name = name;
    this.description = description;
    this.startDate = startDate;
    this.completed = completed;
  }

  Habit.prototype.toggleComplete = function () {
    this.completed = !this.completed;
  };

  Habit.prototype.editDetails = function (newName, newDescription, newDate) {
    if (newName) this.name = newName;
    if (newDescription) this.description = newDescription;
    if (newDate) this.startDate = newDate;
  };

 
  const form = document.getElementById("habit-form");
  const habitList = document.getElementById("habit-list");
  const habitInput = document.getElementById("habit-input");
  const totalHabits = document.getElementById("total-habits");
  const completedHabits = document.getElementById("completed-habits");
  const logoutBtn = document.getElementById("logout-btn");

  let habits =
    JSON.parse(localStorage.getItem(`habittracker.${currentUser}.habits`)) || [];

  function saveHabits() {
    localStorage.setItem(
      `habittracker.${currentUser}.habits`,
      JSON.stringify(habits)
    );
  }

  function renderHabits() {
    habitList.innerHTML = "";

    if (habits.length === 0) {
      const msg = document.createElement("p");
      msg.textContent = "You have no habits yet. Add one below!";
      habitList.appendChild(msg);
    }

    habits.forEach((habit, index) => {
      const li = document.createElement("li");
      li.classList.add("habit-item");

      li.innerHTML = `
        <strong>${habit.completed ? "✅ " : ""}${habit.name}</strong><br>
        <small>${habit.description || "No description"}</small><br>
        <em>Start Date: ${habit.startDate || "Not set"}</em><br>
        <button class="complete-btn">${
          habit.completed ? "Undo" : "Mark Done"
        }</button>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      `;


      li.querySelector(".complete-btn").addEventListener("click", () => {
        habits[index].toggleComplete();
        saveHabits();
        renderHabits();
      });

      li.querySelector(".edit-btn").addEventListener("click", () => {
        const newName = prompt("Edit habit name:", habit.name);
        const newDescription = prompt(
          "Edit description:",
          habit.description || ""
        );
        const newDate = prompt(
          "Edit start date (YYYY-MM-DD):",
          habit.startDate || ""
        );

        habits[index].editDetails(newName, newDescription, newDate);
        saveHabits();
        renderHabits();
      });

      li.querySelector(".delete-btn").addEventListener("click", () => {
        if (confirm("Are you sure you want to delete this habit?")) {
          habits.splice(index, 1);
          saveHabits();
          renderHabits();
        }
      });

      habitList.appendChild(li);
    });

    updateStats();
  }

  function updateStats() {
    totalHabits.textContent = habits.length;
    completedHabits.textContent = habits.filter((h) => h.completed).length;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = habitInput.value.trim();
    if (!name) return alert("Please enter a habit name.");

    const description = prompt("Add a short description:");
    const startDate = prompt(
      "Enter start date (YYYY-MM-DD):",
      new Date().toISOString().slice(0, 10)
    );

    const newHabit = new Habit(name, description, startDate);
    habits.push(newHabit);

    saveHabits();
    renderHabits();

    habitInput.value = "";
  });

  logoutBtn.addEventListener("click", () => {
    if (confirm("Do you want to log out?")) {
      localStorage.removeItem("habittracker.user");
      window.location.href = "../index.html";
    }
  });


  renderHabits();
});
