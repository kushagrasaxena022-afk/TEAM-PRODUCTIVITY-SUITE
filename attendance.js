let checkIn = document.getElementById("checkIn");
let checkOut = document.getElementById("checkOut");
let status = document.getElementById("status");
let time = document.getElementById("time");

checkIn.addEventListener("click", () => {
    let now = new Date();

    status.innerText = "Checked In ✅";
    time.innerText = "Check In Time: " + now.toLocaleTimeString();
});

checkOut.addEventListener("click", () => {
    let now = new Date();

    status.innerText = "Checked Out ✅";
    time.innerText = "Check Out Time: " + now.toLocaleTimeString();
});