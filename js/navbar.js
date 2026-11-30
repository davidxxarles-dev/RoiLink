// ===================================================
// ROILINK
// Navbar Controller
// ===================================================

document.addEventListener("DOMContentLoaded", () => {

    const header = document.getElementById("header");
    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const closeBtn = document.getElementById("close-menu");

    const mobileLinks = mobileMenu
        ? mobileMenu.querySelectorAll("a")
        : [];

    // Sticky Navbar
    function handleScroll() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    // Open Menu
    function openMenu() {

        if (!mobileMenu) return;
    
        mobileMenu.classList.add("active");
    
        document.body.style.overflow = "hidden";
    
    }

    // Close Menu
    function closeMenu() {

        if (!mobileMenu) return;
    
        mobileMenu.classList.remove("active");
    
        document.body.style.overflow = "";
    
    }

    menuBtn?.addEventListener("click", (e) => {

        e.stopPropagation();

        openMenu();

    });

    closeBtn?.addEventListener("click", closeMenu);

    mobileLinks.forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", (e) => {

        if (

            e.key === "Escape" &&
            mobileMenu?.classList.contains("active")

        ) {

            closeMenu();

        }

    });

    document.addEventListener("click", (e) => {

        if (!mobileMenu?.classList.contains("active")) return;

        if (

            !mobileMenu.contains(e.target) &&
            !menuBtn.contains(e.target)

        ) {

            closeMenu();

        }

    });

});