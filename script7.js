// Check JavaScript

console.log("Help & Support JavaScript is running!");


// Sidebar menu

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(function(item) {

    item.addEventListener("click", function(event) {

        event.preventDefault();

        menuItems.forEach(function(menu) {
            menu.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// FAQ click

const faqCards = document.querySelectorAll(".faq-card");

faqCards.forEach(function(card) {

    card.addEventListener("click", function() {

        this.classList.toggle("selected");

    });

});


// Sign out

const signOutBtn = document.getElementById("signOutBtn");

signOutBtn.addEventListener("click", function() {

    const result = confirm(
        "Are you sure you want to sign out?"
    );

    if (result) {
        alert("You have been signed out.");
    }

});