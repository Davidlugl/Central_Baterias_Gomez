document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu button
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('menu-principal');

    function setMenuOpen(open) {
        mainNav.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', open);
        menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        menuToggle.querySelector('i').className = open ? 'fas fa-times' : 'fas fa-bars';
    }

    menuToggle.addEventListener('click', () => {
        setMenuOpen(!mainNav.classList.contains('open'));
    });

    // Smooth scrolling for links to sections of this page
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            setMenuOpen(false);

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Product filtering by category
    const filterButtons = document.querySelectorAll('.chip');
    const productItems = document.querySelectorAll('.product-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(other => {
                other.classList.toggle('selected', other === button);
                other.setAttribute('aria-pressed', other === button);
            });

            productItems.forEach(item => {
                item.hidden = selectedCategory !== 'todos' && item.dataset.category !== selectedCategory;
            });
        });
    });

    // Highlight current section in navigation
    const navLinks = document.querySelectorAll('nav a');
    const sections = [...document.querySelectorAll('main section')];

    function highlightCurrentSection() {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        // The last section that has reached the top part of the screen
        const current = atBottom
            ? sections[sections.length - 1]
            : sections.filter(section => section.getBoundingClientRect().top <= 200).pop() || sections[0];

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current.id);
        });
    }

    window.addEventListener('scroll', highlightCurrentSection, { passive: true });
    highlightCurrentSection();
});
