// ======================================
// RoiLink FAQ Accordion
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const faqItems = document.querySelectorAll(".faq-item");

    if (!faqItems.length) return;

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) return;

        answer.style.maxHeight = "0px";

        question.addEventListener("click", () => {

            const isActive = item.classList.contains("active");

            // Close every other FAQ
            faqItems.forEach(other => {

                other.classList.remove("active");

                const otherAnswer = other.querySelector(".faq-answer");

                if (otherAnswer) {

                    otherAnswer.style.maxHeight = "0px";

                }

            });

            // Re-open if it wasn't already active
            if (!isActive) {

                item.classList.add("active");

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

            }

        });

    });

});