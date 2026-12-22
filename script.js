
// ===============================
// 1. SCROLL REVEAL ANIMATIONS
// ===============================

const revealElements = document.querySelectorAll(
    '.section-container, .project-card, .skill-card, .education-card'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('active');

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ===============================
// 2. ACTIVE NAVIGATION LINKS
// ===============================

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.remove('active-link');

                if (link.getAttribute('href') ===
                    '#' + entry.target.id) {

                    link.classList.add('active-link');

                }

            });

        }

    });

}, {
    threshold: 0.4
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// ===============================
// 3. MOBILE NAVIGATION
// ===============================

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {

    menuButton.addEventListener('click', () => {

        const isOpen = navigation.classList.toggle('show');

        menuButton.setAttribute(
            'aria-expanded',
            isOpen
        );

    });

    navigation.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navigation.classList.remove('show');

            menuButton.setAttribute(
                'aria-expanded',
                'false'
            );

        });

    });

}
