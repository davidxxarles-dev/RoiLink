// ======================================
// RoiLink WhatsApp Chat
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.getElementById("whatsapp-toggle");
    const box = document.querySelector(".whatsapp-box");
    const textarea = document.getElementById("whatsapp-message");
    const sendBtn = document.getElementById("start-chat");

    // Replace with RoiLink's WhatsApp number
    const phoneNumber = "2348027336086";

    // ==========================
    // Toggle Chat Window
    // ==========================

    toggle.addEventListener("click", (e) => {

        e.stopPropagation();

        box.classList.toggle("active");

        if (box.classList.contains("active")) {

            textarea.focus();

        }

    });

    // ==========================
    // Send Message
    // ==========================

    sendBtn.addEventListener("click", () => {

        let message = textarea.value.trim();

        if (!message) {

            message =
            "Hi RoiLink! I'm interested in learning more about your services.";

        }

        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

        textarea.value = "";

        box.classList.remove("active");

    });

    // ==========================
    // Press Enter to Send
    // Shift + Enter = New Line
    // ==========================

    textarea.addEventListener("keydown", (e) => {

        if (e.key === "Enter" && !e.shiftKey) {

            e.preventDefault();

            sendBtn.click();

        }

    });

    // ==========================
    // Close When Clicking Outside
    // ==========================

    document.addEventListener("click", (e) => {

        if (
            !box.contains(e.target) &&
            !toggle.contains(e.target)
        ) {

            box.classList.remove("active");

        }

    });

});