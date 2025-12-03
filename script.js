document.addEventListener('DOMContentLoaded', () => {

    // --- Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- Modal Logic ---
    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            modal.style.display = 'block';
            setTimeout(() => modal.classList.add('show'), 10); // For entry animation
        }
    };

    const closeModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            document.body.style.overflow = ''; // Restore scrolling
            modal.classList.remove('show');
            // Wait for transition to finish before hiding
            setTimeout(() => modal.style.display = 'none', 300);
        }
    };

    // Open modals using data-modal-target
    document.querySelectorAll('[data-modal-target]').forEach(element => {
        element.addEventListener('click', () => {
            const modalId = element.dataset.modalTarget;
            openModal(modalId);
        });
    });

    // Close modals using .close button
    document.querySelectorAll('.modal .close').forEach(button => {
        const modalId = button.closest('.modal').id;
        button.addEventListener('click', () => closeModal(modalId));
    });

    // Close modal on outside click
    window.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal')) {
            closeModal(event.target.id);
        }
    });

    // --- Scroll-Triggered Animations ---
    const animateSkills = () => {
        const skillItems = document.querySelectorAll('.skill-item[data-skill]');
        skillItems.forEach(skill => {
            const progress = skill.dataset.skill;
            const progressBar = skill.querySelector('.skill-progress');
            if (progressBar) {
                progressBar.style.width = progress + '%';
            }
        });
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate skills when the skills section is visible
                if (entry.target.id === 'skills') {
                    animateSkills();
                }
                
                // Optional: Stop observing after animation
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // Trigger when 15% of the element is visible
    });

    // Observe all elements with animation classes
    const elementsToAnimate = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .zoom-in');
    elementsToAnimate.forEach(el => observer.observe(el));

    // Also observe the skills section specifically for the bar animation
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }

});