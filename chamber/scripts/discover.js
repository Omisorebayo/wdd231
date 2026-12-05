
import { places } from "../data/places.mjs";

const discoverCards = document.querySelector("#discover-cards");

// DISPLAY PLACES OF INTEREST

function displayPlaces(places) {
    discoverCards.innerHTML = "";

    places.forEach((place) => {
        const card = document.createElement("article");
        card.classList.add("discover-card");

        const heading = document.createElement("h2");
        heading.textContent = place.name;

        const figure = document.createElement("figure");
        const image = document.createElement("img");

        image.src = place.image;
        image.alt = `View of ${place.name}`;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image);

        const content = document.createElement("div");
        content.classList.add("discover-card-content");

        const address = document.createElement("address");
        address.textContent = place.address;

        const description = document.createElement("p");
        description.textContent = place.description;

        content.append(description, address);

        const button = document.createElement("button");
        button.textContent = "Learn More";
        button.type = "button";

        button.addEventListener("click", () => {
            description.classList.toggle("expanded");

            button.textContent = description.classList.contains("expanded")
                ? "Show Less"
                : "Learn More";
        });

        card.append(
            heading,
            figure,
            content,
            button
        );

        discoverCards.appendChild(card);
    });
}

if (discoverCards) {
    displayPlaces(places);
}


// VISITOR MESSAGE

const visitMessage = document.querySelector("#visit-message");

if (visitMessage) {
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    const currentDate = Date.now();
    const lastVisit = localStorage.getItem("lastVisit");

    if (lastVisit === null || isNaN(Number(lastVisit))) {
        // First visit
        visitMessage.textContent =
            "Welcome! Let us know if you have any questions.";
    } else {
        // Calculate the time between visits
        const timeDifference = currentDate - Number(lastVisit);
        const daysBetweenVisits = Math.floor(
            timeDifference / millisecondsPerDay
        );

        if (timeDifference < millisecondsPerDay) {
            // Less than one day
            visitMessage.textContent =
                "Back so soon! Awesome!";
        } else if (daysBetweenVisits === 1) {
            // Exactly one whole day
            visitMessage.textContent =
                "You last visited 1 day ago.";
        } else {
            // More than one whole day
            visitMessage.textContent =
                `You last visited ${daysBetweenVisits} days ago.`;
        }
    }

    // Store the current visit date
    localStorage.setItem("lastVisit", currentDate);
}
