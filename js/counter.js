// ======================================
// RoiLink Counter Animation
// ======================================

const counters = document.querySelectorAll(".counter");

const speed = 2000; // Total animation duration (ms)

const observer = new IntersectionObserver(

(entries, observer)=>{

    entries.forEach(entry=>{

        if(!entry.isIntersecting) return;

        const counter = entry.target;

        const target = Number(counter.dataset.target);

        animateCounter(counter, target);

        observer.unobserve(counter);

    });

},

{
    threshold:0.4
}

);

counters.forEach(counter=>{

    observer.observe(counter);

});

function animateCounter(counter, target){

    const startTime = performance.now();

    function update(currentTime){

        const elapsed = currentTime - startTime;

        const progress = Math.min(elapsed / speed, 1);

        // Ease-Out Cubic
        const eased = 1 - Math.pow(1 - progress, 3);

        const value = Math.floor(eased * target);

        counter.textContent = value.toLocaleString();

        if(progress < 1){

            requestAnimationFrame(update);

        }else{

            counter.textContent = target.toLocaleString();

        }

    }

    requestAnimationFrame(update);

}