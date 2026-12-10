
import {
    getFavourites,
    toggleFavourite,
    isFavourite
} from "./modules/storage.js";

// ========================================
// DOM ELEMENTS
// ========================================

const recipeContainer = document.querySelector("#recipe-container");
const searchInput = document.querySelector("#recipe-search");
const categoryFilter = document.querySelector("#category-filter");
const recipeCount = document.querySelector("#recipe-count");
const noResults = document.querySelector("#no-results");

const favouritesContainer = document.querySelector("#favourites-container");
const emptyFavourites = document.querySelector("#empty-favourites");

const recipeDialog = document.querySelector("#recipe-dialog");
const closeDialogButton = document.querySelector("#close-recipe-dialog");
const dialogRecipeName = document.querySelector("#dialog-recipe-name");
const dialogRecipeContent = document.querySelector("#dialog-recipe-content");

// ========================================
// RECIPE DATA
// ========================================

let recipes = [];

// ========================================
// FETCH RECIPES FROM JSON
// ========================================

async function getRecipes() {
    try {
        const response = await fetch("./data/recipes.json");

        if (!response.ok) {
            throw new Error("Unable to load recipes.");
        }

        recipes = await response.json();

        displayRecipes(recipes);
        displayFavourites();

    } catch (error) {
        console.error("Recipe loading error:", error);

        if (recipeContainer) {
            recipeContainer.innerHTML =
                "<p>Sorry, recipes could not be loaded. Please try again later.</p>";
        }
    }
}

// ========================================
// FORMAT RECIPE COST
// ========================================

function formatCost(amount) {
    return `₦${Number(amount).toLocaleString("en-NG")}`;
}

// ========================================
// DISPLAY RECIPE CARDS
// ========================================

function displayRecipes(recipeList) {
    if (!recipeContainer) return;

    recipeContainer.innerHTML = "";

    recipeList.forEach((recipe) => {
        const favourite = isFavourite(recipe.id);

        const recipeCard = document.createElement("article");
        recipeCard.classList.add("recipe-card");

        recipeCard.innerHTML = `
            <img
                src="${recipe.image}"
                alt="${recipe.name}"
                loading="lazy"
                width="800"
                height="600"
            >

            <div class="recipe-card-content">
                <h2>${recipe.name}</h2>

                <p>${recipe.description}</p>

                <p><strong>Preparation:</strong> ${recipe.prepTime}</p>

                <p><strong>Cooking:</strong> ${recipe.cookTime}</p>

                <p><strong>Estimated cost:</strong>
                    ${formatCost(recipe.estimatedCost)}
                </p>

                <div class="recipe-card-actions">
                    <button
                        type="button"
                        class="button view-recipe-button"
                        data-recipe-id="${recipe.id}"
                    >
                        View Recipe
                    </button>

                    <button
                        type="button"
                        class="favourite-button"
                        data-favourite-id="${recipe.id}"
                        aria-pressed="${favourite}"
                        aria-label="${favourite ? "Remove" : "Add"} ${recipe.name} ${favourite ? "from" : "to"} favourites"
                    >
                        ${favourite ? "♥ Saved" : "♡ Favourite"}
                    </button>
                </div>
            </div>
        `;

        recipeContainer.appendChild(recipeCard);
    });

    // Update the number of displayed recipes
    if (recipeCount) {
        recipeCount.textContent =
            `${recipeList.length} recipe${recipeList.length === 1 ? "" : "s"} found`;
    }

    // Show or hide the no-results message
    if (noResults) {
        noResults.hidden = recipeList.length > 0;
    }
}

// ========================================
// SEARCH AND CATEGORY FILTER
// ========================================

function filterRecipes() {
    const searchTerm = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "all";

    const filteredRecipes = recipes.filter((recipe) => {
        const matchesSearch =
            recipe.name.toLowerCase().includes(searchTerm) ||
            recipe.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            recipe.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayRecipes(filteredRecipes);
}

// Search as the user types
if (searchInput) {
    searchInput.addEventListener("input", filterRecipes);
}

// Filter when the category changes
if (categoryFilter) {
    categoryFilter.addEventListener("change", filterRecipes);
}

// ========================================
// FAVOURITES
// ========================================

function displayFavourites() {
    if (!favouritesContainer) return;

    const favouriteIds = getFavourites();

    const favouriteRecipes = recipes.filter((recipe) =>
        favouriteIds.includes(String(recipe.id))
    );

    favouritesContainer.innerHTML = "";

    favouriteRecipes.forEach((recipe) => {
        const favouriteCard = document.createElement("article");
        favouriteCard.classList.add("recipe-card");

        favouriteCard.innerHTML = `
            <img
                src="${recipe.image}"
                alt="${recipe.name}"
                loading="lazy"
                width="800"
                height="600"
            >

            <div class="recipe-card-content">
                <h2>${recipe.name}</h2>

                <p>${recipe.description}</p>

                <button
                    type="button"
                    class="button view-recipe-button"
                    data-recipe-id="${recipe.id}"
                >
                    View Recipe
                </button>

                <button
                    type="button"
                    class="favourite-button"
                    data-favourite-id="${recipe.id}"
                    aria-pressed="true"
                    aria-label="Remove ${recipe.name} from favourites"
                >
                    ♥ Remove Favourite
                </button>
            </div>
        `;

        favouritesContainer.appendChild(favouriteCard);
    });

    if (emptyFavourites) {
        emptyFavourites.hidden = favouriteRecipes.length > 0;
    }
}

// Handle favourite button clicks
document.addEventListener("click", (event) => {
    const favouriteButton = event.target.closest("[data-favourite-id]");

    if (!favouriteButton) return;

    const recipeId = favouriteButton.dataset.favouriteId;

    toggleFavourite(recipeId);

    // Refresh recipe cards and favourites
    filterRecipes();
    displayFavourites();
});

// ========================================
// RECIPE DETAILS DIALOG
// ========================================

function openRecipeDialog(recipeId) {
    const recipe = recipes.find(
        (item) => String(item.id) === String(recipeId)
    );

    if (!recipe || !recipeDialog) return;

    if (dialogRecipeName) {
        dialogRecipeName.textContent = recipe.name;
    }

    if (dialogRecipeContent) {
        dialogRecipeContent.innerHTML = `
            <img
                src="${recipe.image}"
                alt="${recipe.name}"
                loading="lazy"
                width="800"
                height="600"
            >

            <p>${recipe.description}</p>

            <p><strong>Preparation time:</strong> ${recipe.prepTime}</p>

            <p><strong>Cooking time:</strong> ${recipe.cookTime}</p>

            <p><strong>Servings:</strong> ${recipe.servings}</p>

            <p><strong>Estimated cost:</strong>
                ${formatCost(recipe.estimatedCost)}
            </p>

            <h3>Ingredients</h3>

            <ul>
                ${recipe.ingredients.map((ingredient) =>
            `<li>${ingredient}</li>`
        ).join("")}
            </ul>

            <h3>Cooking Instructions</h3>

            <ol>
                ${recipe.instructions.map((instruction) =>
            `<li>${instruction}</li>`
        ).join("")}
            </ol>
        `;
    }

    recipeDialog.showModal();
}

// Handle View Recipe buttons
document.addEventListener("click", (event) => {
    const viewButton = event.target.closest("[data-recipe-id]");

    if (!viewButton) return;

    openRecipeDialog(viewButton.dataset.recipeId);
});

// Close the dialog using its close button
if (closeDialogButton && recipeDialog) {
    closeDialogButton.addEventListener("click", () => {
        recipeDialog.close();
    });
}

// Close the dialog when clicking outside its content
if (recipeDialog) {
    recipeDialog.addEventListener("click", (event) => {
        if (event.target === recipeDialog) {
            recipeDialog.close();
        }
    });
}

// ========================================
// INITIALISE RECIPES PAGE
// ========================================

getRecipes();

