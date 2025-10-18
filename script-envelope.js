document.addEventListener('DOMContentLoaded', function() {
    console.log('Envelope page loaded');
    
    const scrollingContainer = document.getElementById('scrolling-envelopes');
    const envelopeLink = document.querySelector('.envelope-link');
    const magicSound = document.getElementById('magic-reveal-sound');

    // -----------------------------
    // ENVELOPE FLOOD GENERATOR
    // -----------------------------
    const NUM_ENVELOPES = 50;
    const ENVELOPE_IMAGE_URL = 'assets/envelope.png';

    function generateEnvelopeFlood() {
        if (!scrollingContainer) return;

        for (let i = 0; i < NUM_ENVELOPES; i++) {
            const envelope = document.createElement('img');
            envelope.src = ENVELOPE_IMAGE_URL;
            envelope.className = 'flood-envelope';
            envelope.alt = 'Floating envelope';

            const startX = Math.random() * 100;
            const size = 80 + Math.random() * 140;
            const speed = 6 + Math.random() * 8;

            envelope.style.left = `${startX}vw`;
            envelope.style.width = `${size}px`;
            envelope.style.top = `${-150 + Math.random() * 300}vh`;
            envelope.style.animationDuration = `${speed}s`;
            envelope.style.animationDelay = `${-Math.random() * speed}s`;

            scrollingContainer.appendChild(envelope);
        }
    }

    generateEnvelopeFlood();

    // -----------------------------
    // ENVELOPE CLICK EFFECTS
    // -----------------------------
    if (envelopeLink) {
        envelopeLink.addEventListener('click', function(e) {
            console.log('Envelope clicked, navigating to letter page');
            
            // Play sound if available
            if (magicSound) {
                try {
                    magicSound.muted = false;
                    magicSound.currentTime = 0;
                    magicSound.play().catch(function(error) {
                        console.log('Audio play failed:', error);
                    });
                } catch (error) {
                    console.log('Audio error:', error);
                }
            }
        });
    }
});