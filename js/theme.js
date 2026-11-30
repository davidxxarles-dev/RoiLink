// ===================================================
// ROILINK
// Theme Controller
// ===================================================

document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;

    const desktopToggle = document.getElementById("theme-toggle");

    const mobileToggle = document.getElementById("mobile-theme-toggle");

    const STORAGE_KEY = "roilink-theme";



    // ==========================================
    // Update Theme Icons
    // ==========================================

    function updateIcons() {

        const isLight = body.classList.contains("light");

        const icon = isLight
            ? "fa-solid fa-sun"
            : "fa-solid fa-moon";

        if (desktopToggle) {
            desktopToggle.innerHTML = `<i class="${icon}"></i>`;
        }

        if (mobileToggle) {
            mobileToggle.innerHTML = `<i class="${icon}"></i>`;
        }

    }



    // ==========================================
    // Update Theme Images
    // ==========================================

    function updateThemeImages() {

        const isDark = !body.classList.contains("light");

        document
            .querySelectorAll("[data-light][data-dark]")
            .forEach(image => {

                image.src = isDark
                    ? image.dataset.dark
                    : image.dataset.light;

            });

    }



    // ==========================================
    // Apply Theme
    // ==========================================

    function applyTheme(theme) {

        if (theme === "light") {

            body.classList.add("light");

        } else {

            body.classList.remove("light");

        }

        localStorage.setItem(STORAGE_KEY, theme);

        updateIcons();

        updateThemeImages();

    }



    // ==========================================
    // Toggle Theme
    // ==========================================

    function toggleTheme() {

        const newTheme = body.classList.contains("light")
            ? "dark"
            : "light";

        applyTheme(newTheme);

    }



    // ==========================================
    // Initial Theme
    // ==========================================

    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme) {

        applyTheme(savedTheme);

    } else {

        const prefersLight = window.matchMedia(
            "(prefers-color-scheme: light)"
        ).matches;

        applyTheme(prefersLight ? "light" : "dark");

    }



    // ==========================================
    // Event Listeners
    // ==========================================

    desktopToggle?.addEventListener("click", toggleTheme);

    mobileToggle?.addEventListener("click", toggleTheme);

});