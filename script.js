// JavaScript for interactive features

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Animated counters
function animateCounters() {
    const counters = {
        tests: { element: document.getElementById('tests-count'), target: 50000, current: 0 },
        patients: { element: document.getElementById('patients-count'), target: 100000, current: 0 },
        accuracy: { element: document.getElementById('accuracy-count'), target: 99.8, current: 0 },
        years: { element: document.getElementById('years-count'), target: 20, current: 0 }
    };

    const interval = setInterval(() => {
        let allComplete = true;

        Object.keys(counters).forEach(key => {
            const counter = counters[key];
            if (counter.current < counter.target) {
                allComplete = false;
                if (key === 'accuracy') {
                    counter.current = Math.min(counter.current + 0.1, counter.target);
                    counter.element.textContent = counter.current.toFixed(1) + '%';
                } else if (key === 'years') {
                    counter.current = Math.min(counter.current + 0.5, counter.target);
                    counter.element.textContent = Math.floor(counter.current);
                } else {
                    counter.current = Math.min(counter.current + (key === 'tests' ? 1000 : 2000), counter.target);
                    counter.element.textContent = counter.current.toLocaleString();
                }
            }
        });

        if (allComplete) {
            clearInterval(interval);
        }
    }, 10);
}

// Start counter animation when statistics section comes into view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
        }
    });
});

const statsSection = document.getElementById('stats');
observer.observe(statsSection);

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-menu a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation delay for better UX
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});