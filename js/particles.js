// ======================================
// RoiLink Particle Background
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("particles-canvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let particles = [];

    let mouse = {
        x: null,
        y: null
    };

    // ==========================
    // Resize Canvas
    // ==========================

    function resizeCanvas(){

        canvas.width = window.innerWidth;

        canvas.height = window.innerHeight;

        createParticles();

    }

    

    // ==========================
    // Mouse Position
    // ==========================

    window.addEventListener("mousemove", e=>{

        mouse.x = e.clientX;

        mouse.y = e.clientY;

    });

    window.addEventListener("mouseleave", ()=>{

        mouse.x = null;

        mouse.y = null;

    });

    // ==========================
    // Particle Class
    // ==========================

    class Particle{

        constructor(){

            this.reset();

            this.x = Math.random() * canvas.width;

            this.y = Math.random() * canvas.height;

        }

        reset(){

            this.size = Math.random() * 2 + 1;

            this.speedX = (Math.random() - .5) * .4;

            this.speedY = (Math.random() - .5) * .4;

        }

        update(){

            this.x += this.speedX;

            this.y += this.speedY;

            if(this.x < 0) this.x = canvas.width;

            if(this.x > canvas.width) this.x = 0;

            if(this.y < 0) this.y = canvas.height;

            if(this.y > canvas.height) this.y = 0;

            // Mouse Attraction

            if(mouse.x){

                const dx = mouse.x - this.x;

                const dy = mouse.y - this.y;

                const distance = Math.sqrt(dx*dx + dy*dy);

                if(distance < 120){

                    this.x -= dx * .002;

                    this.y -= dy * .002;

                }

            }

        }

        draw(){

            ctx.beginPath();

            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "rgba(89,196,74,.75)";

            ctx.fill();

        }

    }

    // ==========================
    // Create Particles
    // ==========================

    function createParticles(){

        particles = [];

        const amount = Math.floor(window.innerWidth / 18);

        for(let i=0;i<amount;i++){

            particles.push(new Particle());

        }

    }

    // ==========================
    // Connect Lines
    // ==========================

    function connectParticles(){

        for(let a=0;a<particles.length;a++){

            for(let b=a+1;b<particles.length;b++){

                const dx = particles[a].x - particles[b].x;

                const dy = particles[a].y - particles[b].y;

                const distance = Math.sqrt(dx*dx + dy*dy);

                if(distance < 110){

                    ctx.beginPath();

                    ctx.strokeStyle =
                        `rgba(89,196,74,${1-distance/110})`;

                    ctx.lineWidth = .5;

                    ctx.moveTo(
                        particles[a].x,
                        particles[a].y
                    );

                    ctx.lineTo(
                        particles[b].x,
                        particles[b].y
                    );

                    ctx.stroke();

                }

            }

        }

    }

    // ==========================
    // Animation Loop
    // ==========================

    function animate(){

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        particles.forEach(p=>{

            p.update();

            p.draw();

        });

        connectParticles();

        requestAnimationFrame(animate);

    }

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    animate();

});