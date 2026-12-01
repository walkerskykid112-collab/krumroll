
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

/* SHOPPING BAG AND CHECKOUT */

.checkout-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.65);
    z-index: 9999;
    justify-content: center;
    align-items: center;
    padding: 15px;
}

.checkout-box {
    background: #FFF8E8;
    color: #55291E;
    width: 100%;
    max-width: 520px;
    max-height: 90vh;
    overflow-y: auto;
    padding: 30px;
    border-radius: 18px;
    position: relative;
}

.close-checkout {
    position: absolute;
    top: 12px;
    right: 18px;
    border: none;
    background: none;
    font-size: 30px;
    cursor: pointer;
    color: #57091C;
}

#cartItems {
    margin: 20px 0;
}

.cart-item {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid #E8A8B7;
}

.cart-item button {
    background: #57091C;
    color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 6px;
    cursor: pointer;
}

.cart-total {
    font-size: 20px;
    margin: 20px 0;
}

.delivery-form {
    margin-top: 25px;
}

.delivery-form label {
    display: block;
    margin: 15px 0 7px;
    font-weight: 600;
}

.delivery-form input,
.delivery-form select {
    width: 100%;
    padding: 14px;
    border: 1px solid #E8A8B7;
    border-radius: 9px;
    background: white;
    font-size: 15px;
    box-sizing: border-box;
}

.delivery-form .main-btn,
.checkout-box > .main-btn {
    display: block;
    width: 100%;
    margin-top: 20px;
    border: none;
    cursor: pointer;
    text-align: center;
}

@media (max-width: 500px) {
    .checkout-box {
        padding: 22px 17px;
    }
}
