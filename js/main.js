document.addEventListener('DOMContentLoaded', () => {
    // Header background once the page scrolls
    const header = document.querySelector('.header');
    if (!header) return;

    const update = () => header.classList.toggle('scrolled', window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
});
