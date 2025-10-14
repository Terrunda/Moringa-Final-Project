document.addEventListener("DOMContentLoaded", () => {
  const habitsList = document.getElementById("habit-items");
  const habitsCompleted = document.getElementById("habits-completed");
  const totalHabits = document.getElementById("total-habits");
  const logoutBtn = document.getElementById("logout-btn");
  const addHabitBtn = document.getElementById("add-habit-btn");

  const currentUser = localStorage.getItem("habittracker.user");

  if (!currentUser) {
    alert("You are not logged in. Redirecting...");
    window.location.href = "index.html";
    return;
  }


  let habits = JSON.parse(localStorage.getItem(`habittracker.${currentUser}.habits`)) || [];

  function Habit(name, completed = false) {
    this.name = name;
    this.completed = completed;
  }

  Habit.prototype.toggle = function () {
    this.completed = !this.completed;
  };

  habits = habits.map(h => Object.assign(new Habit(h.name, h.completed)));

  function renderDashboard() {
    habitsList.innerHTML = "";

    if (habits.length === 0) {
      const emptyMsg = document.createElement("p");
      emptyMsg.textContent = "No habits added yet. Add a new one below!";
      habitsList.appendChild(emptyMsg);
    }

    habits.forEach((habit, index) => {
      const li = document.createElement("li");
      li.classList.add("habit-item");

      const nameSpan = document.createElement("span");
      nameSpan.textContent = habit.completed ? `✅ ${habit.name}` : habit.name;

      const btn = document.createElement("button");
      btn.textContent = habit.completed ? "Undo" : "Mark Done";
      btn.classList.add("complete-btn");

      btn.addEventListener("click", () => {
        habits[index].toggle();
        saveHabits();
        renderDashboard();
      });

      li.append(nameSpan, btn);
      habitsList.appendChild(li);
    });

    updateStats();
  }

  function updateStats() {
    totalHabits.textContent = habits.length;
    habitsCompleted.textContent = habits.filter(h => h.completed).length;
  }

  function saveHabits() {
    localStorage.setItem(`habittracker.${currentUser}.habits`, JSON.stringify(habits));
  }

  addHabitBtn.addEventListener("click", () => {
    const habitName = prompt("Enter a new habit name:");
    if (habitName && habitName.trim() !== "") {
      const newHabit = new Habit(habitName.trim());
      habits.push(newHabit);
      saveHabits();
      renderDashboard();
    }
  });


  logoutBtn.addEventListener("click", () => {
    if (confirm("Do you want to log out?")) {
      localStorage.removeItem("habittracker.user");
      window.location.href = "../index.html";
    }
  });

  renderDashboard();
});
