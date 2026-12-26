const header = document.querySelector(".header");
const SCROLL_THRESHOLD = 40;
const menuToggle = document.querySelector(".header__menu-toggle");
const menuClose = document.querySelector(".mobile-drawer__close");
const mobileDrop = document.querySelector(".mobile-drop");
const mobileDrawer = document.querySelector(".mobile-drawer");
const drawerLinks = document.querySelectorAll(".mobile-drawer a");

function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("header--scrolled", window.scrollY > SCROLL_THRESHOLD);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();

function setMenuState(isOpen) {
    if (!menuToggle || !mobileDrawer || !mobileDrop) return;

    mobileDrawer.classList.toggle("mobile-drawer--open", isOpen);
    mobileDrop.classList.toggle("mobile-drop--open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
}

menuToggle?.addEventListener("click", () => setMenuState(true));
menuClose?.addEventListener("click", () => setMenuState(false));
mobileDrop?.addEventListener("click", () => setMenuState(false));


drawerLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
});


document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenuState(false);
    }
});