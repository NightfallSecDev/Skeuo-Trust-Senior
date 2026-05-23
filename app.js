document.addEventListener('DOMContentLoaded', () => {
    // Skeuomorphic Icon Explainer Logic
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        const icon = card.querySelector('.skeuo-icon');

        // Add keyboard interaction support for screen readers / keyboard navigation
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                // Visual feedback for activation
                card.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    card.style.transform = '';
                    alert(`Navigating to ${card.querySelector('h3').innerText} details.`);
                }, 150);
            }
        });

        // Add subtle 3D tilt effect on mouse move for tactile, skeuomorphic feel
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Limit the rotation to a gentle 8 degrees max for senior-friendly visual stability
            const rotateX = ((y - centerY) / centerY) * -8; 
            const rotateY = ((x - centerX) / centerX) * 8;

            // Apply 3D perspective and subtle parallax to the skeuomorphic icon
            icon.style.transform = `scale(1.2) translateY(-10px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        // Reset transform on mouse leave smoothly
        card.addEventListener('mouseleave', () => {
            icon.style.transform = '';
        });
        
        // Touch events for mobile/tablet users (common for less tech-savvy users)
        card.addEventListener('touchstart', () => {
            // Smoothly scale up for tactile feedback
            icon.style.transform = `scale(1.2) translateY(-10px)`;
        }, { passive: true });

        card.addEventListener('touchend', () => {
            icon.style.transform = '';
        }, { passive: true });
        
        // Click interaction
        card.addEventListener('click', () => {
             // In a real application, this would link to a detailed service page
             console.log(`User selected: ${card.querySelector('h3').innerText}`);
        });
    });

    // Global Chat / FAQ Widget Injection
    const injectChatWidget = () => {
        const chatHTML = `
            <div id="chat-widget" class="chat-widget">
                <button id="chat-toggle" class="chat-toggle" aria-expanded="false" aria-controls="chat-window" aria-label="Open Help & FAQ">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                    <span>Help & FAQ</span>
                </button>
                <div id="chat-window" class="chat-window hidden" role="dialog" aria-labelledby="chat-title">
                    <div class="chat-header">
                        <h3 id="chat-title">Patient Support</h3>
                        <button id="chat-close" class="chat-close" aria-label="Close Help">✕</button>
                    </div>
                    <div class="chat-body">
                        <p class="chat-intro">Hi there! How can we help you today? Here are some frequently asked questions:</p>
                        <ul class="faq-list">
                            <li>
                                <button class="faq-btn" aria-expanded="false">Do you accept Medicare?</button>
                                <div class="faq-answer hidden">Yes, we accept Medicare and most major supplemental insurance plans.</div>
                            </li>
                            <li>
                                <button class="faq-btn" aria-expanded="false">How do I request a refill?</button>
                                <div class="faq-answer hidden">You can request refills through your patient portal or by calling our main office during business hours.</div>
                            </li>
                            <li>
                                <button class="faq-btn" aria-expanded="false">Do you offer transport?</button>
                                <div class="faq-answer hidden">Yes! We partner with local senior transit services. Please call us to schedule a ride.</div>
                            </li>
                        </ul>
                        <a href="contact.html" class="btn btn-primary" style="display: block; text-align: center; margin-top: 16px;">Contact Us Directly</a>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', chatHTML);

        const toggleBtn = document.getElementById('chat-toggle');
        const closeBtn = document.getElementById('chat-close');
        const chatWindow = document.getElementById('chat-window');
        
        toggleBtn.addEventListener('click', () => {
            const isHidden = chatWindow.classList.contains('hidden');
            chatWindow.classList.toggle('hidden');
            toggleBtn.setAttribute('aria-expanded', String(isHidden));
            if (isHidden) {
                setTimeout(() => closeBtn.focus(), 100);
            }
        });

        closeBtn.addEventListener('click', () => {
            chatWindow.classList.add('hidden');
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.focus();
        });

        const faqBtns = document.querySelectorAll('.faq-btn');
        faqBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const answer = btn.nextElementSibling;
                const isExpanded = btn.getAttribute('aria-expanded') === 'true';
                
                // Close all others (optional accordion behavior)
                document.querySelectorAll('.faq-answer').forEach(ans => ans.classList.add('hidden'));
                document.querySelectorAll('.faq-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
                
                if (!isExpanded) {
                    answer.classList.remove('hidden');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
        });
    };

    injectChatWidget();
});
