
/* =========================
   MOBILE NAVIGATION
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});


// Close menu when a link is clicked

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


/* =========================
   SHOPPING CART COUNTER
========================= */

let cartCount = 0;

const cartDisplay = document.getElementById("cartCount");
const addButtons = document.querySelectorAll(".add-btn");

const cartMessage = document.getElementById("cartMessage");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        cartDisplay.textContent = cartCount;

        const productName = button.dataset.name;

        cartMessage.textContent = productName + " added to your bag! ♡";

        cartMessage.classList.add("show");

        setTimeout(function() {

            cartMessage.classList.remove("show");

        }, 2000);

    });

});


/* =========================
   SHOPPING BAG BUTTON
========================= */

const cartBtn = document.getElementById("cartBtn");

cartBtn.addEventListener("click", function() {

    if (cartCount === 0) {

        alert("Your shopping bag is empty! Add some cookies. ♡");

    } else {

        alert("You have " + cartCount + " item(s) in your shopping bag!");

    }

});
