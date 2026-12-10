
export function initializeNavigation() {
    const menuButton = document.querySelector("#menu-button");
    const primaryNav = document.querySelector("#primary-nav");

    // Stop if the navigation elements do not exist
    if (!menuButton || !primaryNav) return;

    // Open and close the mobile navigation
    function toggleMenu() {
        const isExpanded =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", String(!isExpanded));

        menuButton.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );

        primaryNav.classList.toggle("open", !isExpanded);
    }

    // Close the navigation menu
    function closeMenu() {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        primaryNav.classList.remove("open");
    }

    // Hamburger button click
    menuButton.addEventListener("click", toggleMenu);

    // Close menu after selecting a navigation link
    primaryNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when Escape key is pressed
    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            menuButton.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu();
            menuButton.focus();
        }
    });

    // Close menu when clicking outside the navigation
    document.addEventListener("click", (event) => {
        const clickedInsideMenu = primaryNav.contains(event.target);
        const clickedButton = menuButton.contains(event.target);

        if (!clickedInsideMenu && !clickedButton) {
            closeMenu();
        }
    });
}
