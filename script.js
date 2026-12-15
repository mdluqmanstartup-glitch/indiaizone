
// ======================================
// ZAYVO TECHNOLOGIES - MAIN JAVASCRIPT
// ======================================


// MOBILE NAVIGATION
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {

    // Toggle mobile menu
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuButton.textContent = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu after selecting a navigation link
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}


// ======================================
// WHATSAPP CONFIGURATION
// ======================================

const whatsappNumber = "917542968959";


// ======================================
// ZAYVO PAYMENT MODAL
// ======================================

const openPaymentButton = document.getElementById("openPayment");
const paymentModal = document.getElementById("paymentModal");
const closePaymentButton = document.getElementById("closePayment");
const paymentOverlay = document.getElementById("paymentOverlay");


// Open payment popup
if (
    openPaymentButton &&
    paymentModal &&
    closePaymentButton &&
    paymentOverlay
) {

    openPaymentButton.addEventListener("click", () => {

        paymentModal.classList.add("open");
        paymentModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        // Close mobile navigation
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
    closePaymentButton.addEventListener(
        "click",
        closePaymentModal
    );


    // Close when clicking outside the dialog
    paymentOverlay.addEventListener(
        "click",
        closePaymentModal
    );


    // Close using Escape key
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            paymentModal.classList.contains("open")
        ) {
            closePaymentModal();
        }

    });

}
