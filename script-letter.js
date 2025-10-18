document.addEventListener('DOMContentLoaded', function() {
    console.log('Letter page loaded');
    
    const particlesContainer = document.getElementById('parchment-particles');

    // -----------------------------
    // PARCHMENT EFFECTS
    // -----------------------------
    function startParchmentEffects() {
        if (!particlesContainer) return;

        function spawnParticle() {
            const p = document.createElement('div');
            p.className = 'particle';
            const left = Math.random() * 100;
            const top = 10 + Math.random() * 70;
            p.style.left = `${left}vw`;
            p.style.top = `${top}vh`;
            p.style.opacity = '0';
            
            particlesContainer.appendChild(p);

            const driftX = (Math.random() - 0.5) * 40;
            const rise = -(80 + Math.random() * 140);
            const dur = 6 + Math.random() * 6;

            requestAnimationFrame(function() {
                p.style.transition = `transform ${dur}s ease-out, opacity ${dur}s ease-out`;
                p.style.opacity = '1';
                p.style.transform = `translate(${driftX}px, ${rise}px) scale(${0.9 + Math.random() * 0.6})`;
            });

            setTimeout(function() {
                if (p.parentNode === particlesContainer) {
                    p.remove();
                }
            }, (dur + 0.2) * 1000);
        }

        // Start particle generation
        setInterval(function() {
            const count = 2 + Math.floor(Math.random() * 3);
            for (let i = 0; i < count; i++) {
                spawnParticle();
            }
        }, 700);
    }

    // Start effects when page loads
    startParchmentEffects();
});