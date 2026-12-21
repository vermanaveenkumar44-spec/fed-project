const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const remember = document.getElementById("remember").checked;


    // Check empty fields
    if (email === "" || password === "") {

        alert("Please enter email and password.");

        return;
    }


    // Check email
    if (!email.includes("@") || !email.includes(".")) {

        alert("Please enter a valid email address.");

        return;
    }


    // Check password length
    if (password.length < 8) {

        alert("Password must be at least 8 characters long.");

        return;
    }


    // Login successful
    if (remember) {

        alert("Login successful! You will be remembered for 30 days.");
        window.location.href ("./landing.html")

    } else {

        alert("Login successful!");

    }

 

     loginForm.reset();

});



