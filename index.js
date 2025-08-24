const input = document.getElementById("habit-input");
const container = document.getElementById("habit-container");
const addButton = document.getElementById("add-btn");

let habits = [];

// save habits to local storage
function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

// load habits from local storage
function loadHabits() {
  const storedHabits = localStorage.getItem("habits");
  if (storedHabits) {
    habits = JSON.parse(storedHabits);
    renderHabits();
  }
}

function handleAddHabit() {
  const inputValue = input.value.trim();
  if (!inputValue) return;
  habits.push({ name: inputValue, days: new Array(7).fill(false) });

  saveHabits();
  renderHabits();
  input.value = "";
}

function handleCheckboxClick(event) {
  const { habitIndex, dayIndex } = event.target.dataset;
  if (habitIndex && dayIndex) {
    const habit = habits[habitIndex];
    habit.days[dayIndex] = event.target.checked;
    saveHabits();
  }
}

// render the habits on the page
function renderHabits() {
  container.innerHTML = "";
  container.innerHTML = habits
    .map((habit, habitIndex) => {
      const daysHTML = habit.days
        .map(
          (day, dayIndex) => `
          <div class="day">
            <input
              type="checkbox"
              ${day ? "checked" : ""}
              data-habit-index="${habitIndex}"
              data-day-index="${dayIndex}"
            />
            <label class="day-label">${
              ["M", "T", "W", "T", "F", "S", "S"][dayIndex]
            }</label>
          </div>
        `
        )
        .join("");

      return `
        <div class="habit-box">
          <div class="habit">  
            <div class="habit-name">${habit.name}</div>

            <div class="habit-data">
            <div class="days">
              ${daysHTML}
            </div>
  
            <button class="delete-btn" data-habit-index="${habitIndex}">Delete</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function handleDeleteHabit(event) {
  if (event.target.classList.contains("delete-btn")) {
    const habitIndex = event.target.dataset.habitIndex;
    if (habitIndex) {
      habits.splice(habitIndex, 1);

      saveHabits();
      renderHabits();
    }
  }
}

loadHabits();
renderHabits();

addButton.addEventListener("click", handleAddHabit);
container.addEventListener("click", handleCheckboxClick);
container.addEventListener("click", handleDeleteHabit);
