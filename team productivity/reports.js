window.onload = function () {

    // TASKS DATA
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let totalTasks = tasks.length;
    let completedTasks = tasks.filter(t => t.done === true).length;

    let taskPercent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    document.getElementById("taskBar").style.width = taskPercent + "%";
    document.getElementById("taskText").innerText = taskPercent + "%";


    // ATTENDANCE DATA (REAL)
    let present = Number(localStorage.getItem("presentDays")) || 0;
    let total = Number(localStorage.getItem("totalDays")) || 0;

    let attendancePercent = total === 0 ? 0 : Math.round((present / total) * 100);

    document.getElementById("attendanceBar").style.width = attendancePercent + "%";
    document.getElementById("attendanceText").innerText = attendancePercent + "%";
};
function goDashboard() {
    window.location.href = "dashboard.html";
}