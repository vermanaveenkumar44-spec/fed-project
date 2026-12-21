// Email notification

const emailNotification =
    document.getElementById("emailNotification");

emailNotification.addEventListener("change", function () {

    if (this.checked) {
        console.log("Email notifications enabled");
    } else {
        console.log("Email notifications disabled");
    }

});


// Security alerts

const securityAlert =
    document.getElementById("securityAlert");

securityAlert.addEventListener("change", function () {

    if (this.checked) {
        console.log("Security alerts enabled");
    } else {
        console.log("Security alerts disabled");
    }

});


// Sidebar menu

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(function (item) {

    item.addEventListener("click", function (event) {

        event.preventDefault();

        menuItems.forEach(function (menu) {
            menu.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// Sign out button

const signOutBtn =
    document.getElementById("signOutBtn");

signOutBtn.addEventListener("click", function () {

    const confirmLogout =
        confirm("Are you sure you want to sign out?");

    if (confirmLogout) {
        alert("You have been signed out.");
    }

});