window.onload = function () {

    // 📋 Total & Completed Tasks
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    document.getElementById("totalTasks").innerText = tasks.length;

    let completed = tasks.filter(task => task.done === true).length;
    document.getElementById("completedTasks").innerText = completed;

    // 🧾 Attendance
    let present = Number(localStorage.getItem("presentDays")) || 0;
    let total = Number(localStorage.getItem("totalDays")) || 0;

    let percent = total === 0 ? 0 : Math.round((present / total) * 100);

    document.getElementById("attendancePercent").innerText = percent + "%";

    // ⏱ Working Hours
    document.getElementById("workingHours").innerText =
        localStorage.getItem("workingHours") || "0h";
};


// 🚪 Logout
let logout = document.getElementById("logout");

logout.addEventListener("click", function (e) {
    e.preventDefault();

    alert("Logged Out Successfully ✅");

    localStorage.removeItem("login");

    window.location.href = "index.html";
});