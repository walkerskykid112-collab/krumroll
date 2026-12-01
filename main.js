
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
        const priceText = product.querySelector(
            ".product-bottom span"
        ).textContent;

        const price = Number(
            priceText.replace(/[^\d.]/g, "")
        );

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        if (cartMessage) {
            cartMessage.style.display = "block";
            setTimeout(() => {
                cartMessage.style.display = "none";
            }, 2000);
        }
    });
});

// UPDATE BAG
function updateCart() {

    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    cartCount.textContent = count;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("span");
        details.textContent =
            `${item.name} × ${item.quantity} — ₵${(item.price * item.quantity).toFixed(2)}`;

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        row.append(details, remove);
        cartItems.appendChild(row);
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartTotal.textContent = `₵${total.toFixed(2)}`;

    checkoutBtn.disabled = cart.length === 0;
}

// OPEN BAG
cartBtn.addEventListener("click", () => {
    checkoutOverlay.style.display = "flex";
    deliveryForm.hidden = true;
});

// CLOSE BAG
closeCheckout.addEventListener("click", () => {
    checkoutOverlay.style.display = "none";
});

checkoutOverlay.addEventListener("click", event => {
    if (event.target === checkoutOverlay) {
        checkoutOverlay.style.display = "none";
    }
});

// PROCEED TO CHECKOUT
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;

    deliveryForm.hidden = false;
    deliveryForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// CUSTOMER DETAILS
deliveryForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) return;

    const order = {
        customer: document.getElementById("customerName").value,
        phone: document.getElementById("customerPhone").value,
        city: document.getElementById("customerCity").value,
        address: document.getElementById("customerAddress").value,
        gps: document.getElementById("gpsAddress").value,
        landmark: document.getElementById("landmark").value,
        delivery: document.getElementById("deliveryOption").value,
        payment: document.getElementById("paymentNetwork").value,
        products: cart,
        total: cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        )
    };

    console.log("Customer order:", order);

    alert(
        "Your delivery details have been collected. " +
        "Mobile Money payment integration is still required " +
        "before customers can pay."
    );
});

