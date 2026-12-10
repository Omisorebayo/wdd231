
import { initializeNavigation } from "./modules/navigation.js";

// Initialise the website navigation
initializeNavigation();

// Display the current year in the footer
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
