let loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", async () => {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  try {
   const response = await fetch("http://localhost:5000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (data.success) {
      alert("Login Successful ✅");
      window.location.href = "dashboard.html";
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert("Backend server is not running!");
  }
});