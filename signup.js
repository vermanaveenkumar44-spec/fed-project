

function theme() {
    document.body.classList.toggle("dark");
}




function login() {
    alert("Login Page");
}




function signup() {
    alert("Sign Up Page");
}




document.querySelector('a[href="#about"]').addEventListener("click", function (e) {
    e.preventDefault();
    alert("This is WebTech Practice website.");
});




document.querySelector('a[href="#services"]').addEventListener("click", function (e) {
    e.preventDefault();
    alert("HTML, CSS and JavaScript practice services.");
});