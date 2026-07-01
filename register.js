document.getElementById("registerBtn").addEventListener("click", () => {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // check duplicate user
    let exists = users.find(u => u.email === email);

    if (exists) {
        alert("User already exists ❌");
        return;
    }

    users.push({
        email: email,
        password: password
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered Successfully ✅");

    window.location.href = "index.html";
});