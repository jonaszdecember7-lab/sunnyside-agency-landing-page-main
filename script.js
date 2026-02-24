const menuToggle = document.querySelector('.menu-icon');
const mobileMenu = document.querySelector('.mobile-menu')

menuToggle.addEventListener('click', () => {
    menuToggle.ariaExpanded = menuToggle.ariaExpanded === "true" ? "false" : "true";
    mobileMenu.classList.toggle('hidden');
})