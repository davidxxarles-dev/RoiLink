// ===================================================
// ROILINK
// Scroll Controller
// ===================================================

document.addEventListener("DOMContentLoaded", () => {

    const progressBar = document.getElementById("progress-bar");

    const backToTop = document.getElementById("backToTop");

    const header = document.getElementById("header");

    const reveals = document.querySelectorAll(".reveal");

    const navLinks = document.querySelectorAll(".nav-links a");

    const sections = document.querySelectorAll("section[id]");

    let ticking = false;



    // ==========================================
    // Update Everything On Scroll
    // ==========================================

    function updateScrollUI() {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;



        // =====================================
        // Scroll Progress Bar
        // =====================================

        const progress =
            (scrollTop / documentHeight) * 100;

        if (progressBar) {

            progressBar.style.width = progress + "%";

        }



        // =====================================
        // Back To Top Button
        // =====================================

        if (backToTop) {

            if (scrollTop > 500) {

                backToTop.classList.add("show");

            }

            else {

                backToTop.classList.remove("show");

            }

        }



        // =====================================
        // Sticky Header
        // =====================================

        if (header) {

            if (scrollTop > 40) {

                header.classList.add("scrolled");

            }

            else {

                header.classList.remove("scrolled");

            }

        }



        // =====================================
        // Reveal Elements
        // =====================================

        reveals.forEach(element => {

            const top = element.getBoundingClientRect().top;

            const trigger = window.innerHeight * 0.85;

            if (top < trigger) {

                element.classList.add("active");

            }

        });



        // =====================================
        // Active Navbar Link
        // =====================================

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            const sectionHeight = section.offsetHeight;

            const id = section.getAttribute("id");

            if (

                scrollTop >= sectionTop &&

                scrollTop < sectionTop + sectionHeight

            ) {

                navLinks.forEach(link => {

                    link.classList.remove("active");

                });

                const active = document.querySelector(

                    `.nav-links a[href="#${id}"]`

                );

                if (active) {

                    active.classList.add("active");

                }

            }

        });

        ticking = false;

    }



    // ==========================================
    // requestAnimationFrame Optimization
    // ==========================================

    window.addEventListener("scroll", () => {

        if (!ticking) {

            requestAnimationFrame(updateScrollUI);

            ticking = true;

        }

    });



    updateScrollUI();



    // ==========================================
    // Back To Top
    // ==========================================

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }



    // ==========================================
    // Smooth Anchor Scrolling
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(e) {

            const target = document.querySelector(

                this.getAttribute("href")

            );

            if (!target) return;

            e.preventDefault();

            window.scrollTo({

                top: target.offsetTop - 90,

                behavior: "smooth"

            });

        });

    });

});