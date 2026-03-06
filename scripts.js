// Tailwind Configuration
tailwind.config = {
    theme: {
        extend: {
            colors: {
                taxi: '#FFC107',
                rust: '#D84315',
                tripol: '#1565C0',
                bhaanr: '#8D6E63',
                kettle: '#B0BEC5',
                wall: '#EFEBE9',
                dark: '#212121'
            },
            fontFamily: {
                sign: ['"Rozha One"', 'serif'],
                hand: ['Caveat', 'cursive'],
                mono: ['"Space Mono"', 'monospace'],
            }
        }
    }
};

lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    
    // Header scroll effect
    const header = document.querySelector('#desktopNav div');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-[5px_5px_0px_#212121]');
            header.classList.replace('bg-wall/90', 'bg-taxi');
        } else {
            header.classList.remove('shadow-[5px_5px_0px_#212121]');
            header.classList.replace('bg-taxi', 'bg-wall/90');
        }
    });

    // Scroll reveal animations
    const revealElements = document.querySelectorAll('.reveal-up');
    const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));
    
});