// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// SHOPPING BAG
let cart = [];

const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const checkoutOverlay = document.getElementById("checkoutOverlay");
const closeCheckout = document.getElementById("closeCheckout");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const deliveryForm = document.getElementById("deliveryForm");
const cartMessage = document.getElementById("cartMessage");

// ADD PRODUCTS
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {
        const product = button.closest(".product-card");
        const name = button.dataset.name;
        const priceText = product.querySelector(".product-bottom span").textContent;
        const price = Number(priceText.replace(/[^\d.]/g, ""));
        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        updateCart();

        if (cartMessage) {
            cartMessage.classList.add("show");
            setTimeout(() => cartMessage.classList.remove("show"), 2000);
        }
    });
});

// UPDATE BAG
function updateCart() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("span");
        details.textContent = `${item.name} × ${item.quantity} — ₵${(item.price * item.quantity).toFixed(2)}`;

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        row.append(details, remove);
        cartItems.appendChild(row);
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = `₵${total.toFixed(2)}`;
    checkoutBtn.disabled = cart.length === 0;
}

// OPEN AND CLOSE BAG
cartBtn.addEventListener("click", () => {
    checkoutOverlay.style.display = "flex";
    deliveryForm.hidden = true;
});

closeCheckout.addEventListener("click", () => {
    checkoutOverlay.style.display = "none";
});

checkoutOverlay.addEventListener("click", event => {
    if (event.target === checkoutOverlay) checkoutOverlay.style.display = "none";
});

// PROCEED TO CHECKOUT
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;

    deliveryForm.hidden = false;
    deliveryForm.scrollIntoView({ behavior: "smooth", block: "start" });
});

// PREPARE WHATSAPP ORDER
deliveryForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your bag is empty. Add at least one item before checkout.");
        return;
    }

    if (!deliveryForm.reportValidity()) return;

    const value = id => document.getElementById(id).value.trim();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const lines = cart.map(item =>
        `• ${item.name} — ${item.quantity} × ₵${item.price.toFixed(2)} = ₵${(item.price * item.quantity).toFixed(2)}`
    );

    const message = [
        "Hello KRUMRÖLL, I would like to place this order:",
        "",
        "CUSTOMER DETAILS",
        `Name: ${value("customerName")}`,
        `Phone: ${value("customerPhone")}`,
        `City/Town: ${value("customerCity")}`,
        `House/Delivery address: ${value("customerAddress")}`,
        `GhanaPost GPS: ${value("gpsAddress")}`,
        value("landmark") ? `Landmark: ${value("landmark")}` : null,
        `Receive by: ${value("deliveryOption")}`,
        "",
        "ORDER ITEMS",
        ...lines,
        "",
        `Subtotal: ₵${subtotal.toFixed(2)}`,
        `Total: ₵${subtotal.toFixed(2)}`,
        "",
        "Please confirm availability and any delivery details. I will review this message and tap Send in WhatsApp to submit the order."
    ].filter(line => line !== null).join("\n");

    const whatsappUrl = `https://wa.me/233547062562?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

updateCart();

