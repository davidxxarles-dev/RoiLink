// ======================================
// RoiLink Main JavaScript
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "%cRoiLink Website Loaded 🚀",
        "color:#59C44A;font-size:16px;font-weight:bold;"
    );

    // ======================================
    // Mouse Glow
    // ======================================

    const glow = document.getElementById("cursor-glow");

    if(glow){

        document.addEventListener("mousemove",(e)=>{

            glow.style.left = e.clientX + "px";

            glow.style.top = e.clientY + "px";

        });

    }

    // ======================================
    // Reveal Elements on Scroll
    // ======================================

    const revealElements = document.querySelectorAll(".reveal");

    if(revealElements.length){

        const revealObserver = new IntersectionObserver(

            (entries)=>{

                entries.forEach(entry=>{

                    if(entry.isIntersecting){

                        entry.target.classList.add("revealed");

                    }

                });

            },

            {
                threshold:.15
            }

        );

        revealElements.forEach(element=>{

            revealObserver.observe(element);

        });

    }

    // ======================================
    // Update Copyright Year
    // ======================================

    const year = document.getElementById("year");

    if(year){

        year.textContent = new Date().getFullYear();

    }

    // ======================================
    // Fade Body In
    // ======================================

    document.body.classList.add("loaded");

});