const form = document.getElementById("profileForm");

const cancelBtn = document.getElementById("cancelBtn");

const logout = document.getElementById("logout");


// Save Changes

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const city = document.getElementById("city").value.trim();


    // Validation

    if (fullName === "") {
        alert("Please enter your full name.");
        return;
    }

    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email.");
        return;
    }

    if (phone === "") {
        alert("Please enter your phone number.");
        return;
    }

    if (city === "") {
        alert("Please enter your city.");
        return;
    }


    // Save data

    localStorage.setItem("fullName", fullName);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("city", city);

    alert("Profile changes saved successfully!");

});


// Cancel Changes

cancelBtn.addEventListener("click", function () {

    const answer = confirm(
        "Are you sure you want to cancel your changes?"
    );

    if (answer) {
        form.reset();

        alert("Changes cancelled.");
    }

});


// Sign Out

logout.addEventListener("click", function (e) {

    e.preventDefault();

    const answer = confirm("Are you sure you want to sign out?");

    if (answer) {

        alert("You have been signed out.");

        window.location.href = "login.html";
    }

});