
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const firstName = document.getElementById("firstname").value.trim();
    const lastName = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmpassword").value;

    const terms = document.getElementById("Terms").checked;


    if (
        firstName === "" ||
        lastName === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {
        alert("Please fill all fields.");
        return;
    }


    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email.");
        return;
    }


    if (password.length < 8) {
        alert("Password must be at least 8 characters.");
        return;
    }


    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }


    if (!terms) {
        alert("Please accept the Terms.");
        return;
    }


    alert("Account Created Successfully!");

    form.reset();
});