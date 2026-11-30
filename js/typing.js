// ===================================================
// ROILINK
// Hero Typing Animation
// ===================================================

document.addEventListener("DOMContentLoaded", () => {

    const typingText = document.getElementById("typing-text");

    if (!typingText) return;

    const words = [

        "Localize Products Worldwide.",
    
        "Translate. Edit. Proofread.",
    
        "Collect High-Quality AI Data.",
    
        "Annotate Images & Text.",
    
        "Improve Search Relevance.",
    
        "Transcribe Audio & Video.",
    
        "Power The Next Generation Of AI."
    
    ];

    let wordIndex = 0;

    let charIndex = 0;

    let deleting = false;



    function type() {

        const currentWord = words[wordIndex];



        if (!deleting) {

            typingText.textContent = currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(type, 1800);

                return;

            }

            setTimeout(type, 75);

        }

        else {

            typingText.textContent = currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;

                }

                setTimeout(type, 400);

                return;

            }

            setTimeout(type, 35);

        }

    }

    type();

});