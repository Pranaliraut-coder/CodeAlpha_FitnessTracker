let totalSteps = 0;
let totalCalories = 0;
let totalWorkout = 0;

let activities = JSON.parse(localStorage.getItem("activities")) || [];

function addActivity() {
const steps = Number(document.getElementById("stepInput").value);
const calories = Number(document.getElementById("calorieInput").value);
const workout = Number(document.getElementById("workoutInput").value);

if (
    !Number.isFinite(steps) ||
    !Number.isFinite(calories) ||
    !Number.isFinite(workout) ||
    steps < 0 ||
    calories < 0 ||
    workout < 0 ||
    (steps === 0 && calories === 0 && workout === 0)
) {
    alert("Please enter valid fitness activity details.");
    return;
}

const activity = {
    steps: steps,
    calories: calories,
    workout: workout,
    date: new Date().toLocaleString()
};

activities.push(activity);

localStorage.setItem("activities", JSON.stringify(activities));

document.getElementById("stepInput").value = "";
document.getElementById("calorieInput").value = "";
document.getElementById("workoutInput").value = "";

updateDashboard();

}

function updateDashboard() {
totalSteps = 0;
totalCalories = 0;
totalWorkout = 0;

activities.forEach(activity => {
    totalSteps += activity.steps;
    totalCalories += activity.calories;
    totalWorkout += activity.workout;
});

document.getElementById("steps").textContent = totalSteps;
document.getElementById("calories").textContent = totalCalories;
document.getElementById("workout").textContent = totalWorkout;

const progress = Math.min((totalSteps / 10000) * 100, 100);

document.getElementById("progressBar").style.width = progress + "%";
document.getElementById("progressBar").textContent =
    Math.round(progress) + "%";

document.getElementById("message").textContent =
    progress >= 100
        ? "Congratulations! Daily step goal completed!"
        : "Keep Moving! Stay Healthy";

showHistory();

}

function showHistory() {
const history = document.getElementById("history");

history.innerHTML = "";

activities.forEach((activity, index) => {
    const item = document.createElement("div");

    item.innerHTML = `
        <p>
            Steps: ${activity.steps} |
            Calories: ${activity.calories} |
            Workout: ${activity.workout} minutes
            <br>
            Date: ${activity.date}
            <button onclick="deleteActivity(${index})">Delete</button>
        </p>
        <hr>
    `;

    history.appendChild(item);
});

}

function deleteActivity(index) {
activities.splice(index, 1);
localStorage.setItem("activities", JSON.stringify(activities));
updateDashboard();
}

updateDashboard();
