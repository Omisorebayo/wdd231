
/* =========================================
   NAIJA BUDGET KITCHEN
   LOCAL STORAGE MODULE
========================================= */

const STORAGE_KEY = "naijaBudgetKitchenFavourites";

/**
 * Retrieve saved favourite recipes.
 * @returns {Array} Saved recipe IDs.
 */
export function getFavourites() {
    const savedFavourites = localStorage.getItem(STORAGE_KEY);

    if (!savedFavourites) {
        return [];
    }

    try {
        const favourites = JSON.parse(savedFavourites);

        return Array.isArray(favourites) ? favourites : [];
    } catch (error) {
        console.error("Unable to read favourite recipes:", error);
        return [];
    }
}

/**
 * Save favourite recipes to localStorage.
 * @param {Array} favourites
 */
export function saveFavourites(favourites) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
}

/**
 * Add or remove a recipe from favourites.
 * @param {string|number} recipeId
 * @returns {Array} Updated favourites.
 */
export function toggleFavourite(recipeId) {
    const favourites = getFavourites();
    const recipeIdString = String(recipeId);

    const index = favourites.indexOf(recipeIdString);

    if (index === -1) {
        favourites.push(recipeIdString);
    } else {
        favourites.splice(index, 1);
    }

    saveFavourites(favourites);

    return favourites;
}

/**
 * Check whether a recipe is a favourite.
 * @param {string|number} recipeId
 * @returns {boolean}
 */
export function isFavourite(recipeId) {
    return getFavourites().includes(String(recipeId));
}
