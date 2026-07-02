# Team Productivity Suite (TPS)

The Team Productivity Suite is a web-based organizational application designed to help manage employee workflows and track team metrics. 

## 🚀 Features:

* **User Authentication:** Includes an employee login page[cite: 7] and a registration system for creating new accounts[cite: 9]. 
* **Admin Access:** Pre-configured authentication allows login using the email "admin@gmail.com" and password "1234"[cite: 19].
* **Interactive Dashboard:** A central hub that displays key metrics such as total tasks, completed tasks, attendance days, and working hours[cite: 5].
* **Attendance Management:** Features a dedicated interface for users to check in and check out, which records and displays the exact local time of the action[cite: 2, 3].
* **Visual Reports Dashboard:** Calculates and displays visual progress bars for overall task completion and attendance percentages[cite: 17, 18].
* **Client-Side Storage:** Utilizes browser `localStorage` to save user credentials, track active sessions, and persist dashboard data without needing an immediate database connection[cite: 6, 10].

## 🛠️ Technologies Used

* **HTML5:** Semantic page structures[cite: 2, 5, 7, 9, 17].
* **CSS3:** Custom styling, responsive flexbox layouts, and interactive hover states[cite: 1, 4, 8, 16, 20].
* **JavaScript (Vanilla):** DOM manipulation, event listeners, and data handling[cite: 3, 6, 10, 18, 19].

## 📂 Project Structure

* `index.html` / `style.css` / `script.js` - Handles the initial employee login interface and hardcoded admin authentication[cite: 7, 19, 20].
* `register.html` / `register.css` / `register.js` - Manages new user account creation and duplicate user checks[cite: 8, 9, 10].
* `dashboard.html` / `dashboard.css` / `dashboard.js` - Serves as the main hub displaying aggregated productivity and attendance metrics[cite: 4, 5, 6].
* `attendance.html` / `attendance.css` / `attendance.js` - Contains the check-in/check-out timestamp logic[cite: 1, 2, 3].
* `reports.html` / `reports.css` / `reports.js` - Renders the visual analytics and progress bars[cite: 16, 17, 18].

## 💻 How to Run Locally

1. Clone this repository to your local machine.
2. Navigate to the project directory.
3. Open `index.html` in any modern web browser to launch the application[cite: 7].
4. Log in using the default admin credentials (`admin@gmail.com` / `1234`) or register a new account to explore the dashboard features[cite: 9, 19].

---
*Note: This project is currently configured as a frontend application using browser storage. If backend architecture is added later, installation instructions and database connection steps will need to be updated here.*
