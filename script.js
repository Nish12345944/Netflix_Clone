// Enhanced Netflix Clone Interactions

// Smooth scroll for navigation
document.addEventListener('DOMContentLoaded', function() {
    
    // Add floating particles effect
    createFloatingParticles();
    
    // FAQ accordion functionality
    setupFAQAccordion();
    
    // Enhanced button interactions
    setupButtonEffects();
    
    // Intersection Observer for animations
    setupScrollAnimations();
});

// Create floating particles in the background
function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(229, 9, 20, 0.3);
            border-radius: 50%;
            animation: float ${Math.random() * 10 + 5}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleContainer.appendChild(particle);
    }
    
    document.body.appendChild(particleContainer);
    
    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// FAQ Accordion functionality
function setupFAQAccordion() {
    const faqBoxes = document.querySelectorAll('.faqbox');
    
    faqBoxes.forEach((box, index) => {
        // Add answer content
        const answers = [
            "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies and documentaries on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price. There's always something new to discover and new TV shows and movies are added every week!",
            "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts. You can change your plan anytime. The Mobile plan lets you stream on 1 phone or tablet in standard definition. Basic plan allows streaming on 1 screen at a time in standard definition. Standard plan allows streaming on 2 screens simultaneously in high definition. Premium plan allows streaming on 4 screens simultaneously in ultra high definition.",
            "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want. You'll find content for all ages and tastes including action, comedy, drama, horror, sci-fi, romance, documentaries, and much more. Popular titles include Stranger Things, The Crown, Squid Game, Money Heist, Sacred Games, Delhi Crime, and thousands more.",
            "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Netflix is available on Android phones and tablets, iPhone, iPad, iPod touch, Smart TVs, game consoles including PlayStation and Xbox, streaming media players like Roku and Apple TV, set-top boxes, and Blu-ray players. You can also watch Netflix on your computer using a web browser."
        ];
        
        const answer = document.createElement('div');
        answer.className = 'faq-answer';
        answer.style.cssText = `
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.4s ease;
            padding: 0 30px;
            background: rgba(0,0,0,0.3);
            margin-top: 1px;
            border-radius: 0 0 12px 12px;
        `;
        answer.innerHTML = `<p style="padding: 20px 0; color: rgba(255,255,255,0.9); line-height: 1.6; font-size: 18px;">${answers[index] || 'More information coming soon!'}</p>`;
        
        box.parentNode.insertBefore(answer, box.nextSibling);
        
        box.addEventListener('click', () => {
            const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';
            
            // Close all other FAQs
            document.querySelectorAll('.faq-answer').forEach(ans => {
                ans.style.maxHeight = '0px';
            });
            
            document.querySelectorAll('.faqbox svg').forEach(svg => {
                svg.style.transform = 'rotate(0deg)';
            });
            
            // Toggle current FAQ
            if (!isOpen) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                box.querySelector('svg').style.transform = 'rotate(45deg)';
            }
        });
    });
}

// Enhanced button effects
function setupButtonEffects() {
    const buttons = document.querySelectorAll('.btn, .btn-red, .btn-red-sm');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(0) scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
    });
}



// Intersection Observer for scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('section.first').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.8s ease-out';
        observer.observe(section);
    });
}

// Add typing effect to hero text
function addTypingEffect() {
    const heroText = document.querySelector('.hero span:first-child');
    if (heroText) {
        const text = heroText.textContent;
        heroText.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
}

// Initialize typing effect
setTimeout(addTypingEffect, 2000);