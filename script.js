let activities = JSON.parse(localStorage.getItem("activities")) || [];

function addActivity() {
    let steps = Number(document.getElementById("stepInput").value);
    let calories = Number(document.getElementById("calorieInput").value);
    let workout = Number(document.getElementById("workoutInput").value);

    if (!steps && !calories && !workout) {
        alert("Please enter activity details!");
        return;
    }

    activities.push({ steps, calories, workout });

    localStorage.setItem("activities", JSON.stringify(activities));

    document.getElementById("stepInput").value = "";
    document.getElementById("calorieInput").value = "";
    document.getElementById("workoutInput").value = "";

    displayActivities();
}

function displayActivities() {
    let totalSteps = 0;
    let totalCalories = 0;
    let totalWorkout = 0;

    activities.forEach(activity => {
        totalSteps += activity.steps;
        totalCalories += activity.calories;
        totalWorkout += activity.workout;
    });

    document.getElementById("steps").innerText = totalSteps;
    document.getElementById("calories").innerText = totalCalories;
    document.getElementById("workout").innerText = totalWorkout + " min";

    let progress = Math.min((totalSteps / 10000) * 100, 100);

    document.getElementById("progressBar").style.width = progress + "%";
    document.getElementById("progressBar").innerText = Math.round(progress) + "%";
}

displayActivities();