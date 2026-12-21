// ===============================
// Dark / Light Theme
// ===============================

function toggleTheme() {

    document.body.classList.toggle("dark");

    let theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("theme", theme);

    document.getElementById("themeBtn").innerText =
        theme === "dark" ? "☀️" : "🌙";
}


// Load saved theme

window.onload = function () {

    let savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        document.getElementById("themeBtn").innerText = "☀️";
    }

};


// ===============================
// Sidebar Navigation
// ===============================

function showSection(sectionId, button) {

    let sections = document.querySelectorAll(".page-section");

    sections.forEach(function(section) {
        section.classList.add("hidden");
    });

    document.getElementById(sectionId)
        .classList.remove("hidden");


    // Remove active class

    let buttons = document.querySelectorAll(".menu-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}


// ===============================
// Edit Profile
// ===============================

function editProfile() {

    alert("Edit Profile button clicked!");

    showSection(
        "profile",
        document.querySelectorAll(".menu-btn")[1]
    );
}


// ===============================
// Save Profile
// ===============================

function saveProfile() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {

        alert("Please fill all fields!");

        return;
    }

    localStorage.setItem("username", name);
    localStorage.setItem("useremail", email);

    alert("Profile saved successfully!");
}


// ===============================
// Change Password
// ===============================

function changePassword() {

    let password = prompt("Enter your new password:");

    if (password === null) {
        return;
    }

    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;
    }

    localStorage.setItem("password", password);

    alert("Password changed successfully!");
}


// ===============================
// Help & Support
// ===============================

function helpSupport() {

    alert(
        "Help & Support\n\n" +
        "Email: support@webtech.practice"
    );
}


// ===============================
// Notification
// ===============================

function showNotification() {

    alert("🔔 You have a new notification!");
}


// ===============================
// Sign Out
// ===============================

function signOut() {

    let result = confirm(
        "Are you sure you want to sign out?"
    );

    if (result) {

        localStorage.removeItem("username");
        localStorage.removeItem("useremail");
        localStorage.removeItem("password");

        alert("You have been signed out!");

        window.location.reload();
    }
}