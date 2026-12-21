function theme() {
    document.body.classList.toggle("dark");
}


// Login
function login() {
    window.location.href = "login.html";
}


// Signup
function signup() {
    window.location.href = "signup.html";
}


// Carousel
let i = 0;

let title = [
    "Complete Auth Flow",
    "Modern Web Design",
    "Easy JavaScript Practice"
];

let text = [
    "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions.",
    "A clean and responsive design for students and developers.",
    "Practice HTML, CSS and JavaScript with simple interactive features."
];

function show() {
    document.getElementById("title").innerText = title[i];
    document.getElementById("text").innerText = text[i];
}

function next() {
    i++;

    if (i == title.length) {
        i = 0;
    }

    show();
}

function previous() {
    i--;

    if (i < 0) {
        i = title.length - 1;
    }

    show();
}