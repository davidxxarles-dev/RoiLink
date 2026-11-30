// ==================================================
// ROILINK LOADER
// ==================================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const progressCircle = document.querySelector(".progress");
    const progressValue = document.getElementById("progress-value");
    const loaderText = document.getElementById("loader-text");

    if (!loader || !progressCircle || !progressValue || !loaderText) {
        return;
    }

    const circumference = 408;

    progressCircle.style.strokeDasharray = circumference;
    progressCircle.style.strokeDashoffset = circumference;

    const steps = [

        {
            value: 0,
            text: "Initializing AI Engine..."
        },

        {
            value: 17,
            text: "Loading Language Models..."
        },

        {
            value: 43,
            text: "Connecting Neural Network..."
        },

        {
            value: 78,
            text: "Preparing Workspace..."
        },

        {
            value: 100,
            text: "Launching RoiLink..."
        }

    ];

    let index = 0;

    function animateLoader() {

        if (index >= steps.length) {

            setTimeout(() => {

                loader.classList.add("loader-hidden");

                setTimeout(() => {

                    loader.remove();

                }, 800);

            }, 400);

            return;

        }

        const step = steps[index];

        const offset = circumference - ((step.value / 100) * circumference);

        progressCircle.style.strokeDashoffset = offset;

        progressValue.textContent = `${step.value}%`;

        loaderText.style.opacity = "0";

        setTimeout(() => {

            loaderText.textContent = step.text;
            loaderText.style.opacity = "1";

        }, 150);

        index++;

        setTimeout(animateLoader, 650);

    }

    animateLoader();

});