// Load data from localStorage

function loadDashboard() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let completed = tasks.filter(t => t.status === "done").length;

    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    let hours = JSON.parse(localStorage.getItem("hours")) || 0;

    // Update UI
    document.getElementById("totalTasks").innerText = tasks.length;
    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("attendance").innerText = attendance.length;
    document.getElementById("hours").innerText = hours + " hrs";
}

loadDashboard();



    // logout
    let logout = document.getElementById("logout");

    if (logout) {
        logout.addEventListener("click", function (e) {
            e.preventDefault();
            localStorage.removeItem("login");
            window.location.href = "index.html";
        });
    }
