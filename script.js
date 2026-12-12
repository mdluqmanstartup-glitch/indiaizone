
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.textContent = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

// Close menu after selecting a section
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// Send selected pricing plan to WhatsApp
const whatsappNumber = "917542968959";

document.querySelectorAll(".request-plan").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();

        const plan = button.dataset.plan;
        const message =
            `Hello Indiaizone! I am interested in the ${plan}. Please share the details.`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
});


// ======================================
// ZAYVO PAYMENT MODAL
// ======================================

const openPaymentButton = document.getElementById("openPayment");
const paymentModal = document.getElementById("paymentModal");
const closePaymentButton = document.getElementById("closePayment");
const paymentOverlay = document.getElementById("paymentOverlay");

// Open payment popup
openPaymentButton.addEventListener("click", () => {
    paymentModal.classList.add("open");
    paymentModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    // Close mobile navigation after selecting Payment
    if (navLinks) {
        navLinks.classList.remove("open");
    }

    if (menuButton) {
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    }

    closePaymentButton.focus();
});

// Close payment popup
function closePaymentModal() {
    paymentModal.classList.remove("open");
    paymentModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    openPaymentButton.focus();
}

// Close button
closePaymentButton.addEventListener("click", closePaymentModal);

// Close when clicking outside the payment box
paymentOverlay.addEventListener("click", closePaymentModal);

// Close with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && paymentModal.classList.contains("open")) {
        closePaymentModal();
    }
});