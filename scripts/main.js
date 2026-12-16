const header = document.querySelector(".header");
const SCROLL_THRESHOLD = 40;

function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("header--scrolled", window.scrollY > SCROLL_THRESHOLD);
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();
