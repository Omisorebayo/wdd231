
// ========================================
// BUDGET CALCULATOR
// ========================================

const budgetForm = document.querySelector("#budget-calculator");
const availableBudget = document.querySelector("#available-budget");
const budgetPeriod = document.querySelector("#budget-period");
const calculatorResult = document.querySelector("#calculator-result");
const budgetSummary = document.querySelector("#budget-summary");

if (budgetForm) {
    budgetForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const budget = Number(availableBudget.value);
        const period = budgetPeriod.value;

        if (!Number.isFinite(budget) || budget <= 0) {
            budgetSummary.textContent = "Please enter a valid budget amount.";
            calculatorResult.hidden = false;
            return;
        }

        let dailyBudget = budget;

        if (period === "weekly") {
            dailyBudget = budget / 7;
        } else if (period === "monthly") {
            dailyBudget = budget / 30;
        }

        calculatorResult.hidden = false;

        budgetSummary.textContent =
            `Your estimated daily food budget is ₦${dailyBudget.toLocaleString("en-NG", {
                maximumFractionDigits: 2
            })}.`;

    });
}

// ========================================
// BUDGET MEAL SUGGESTIONS
// ========================================

const budgetMealContainer = document.querySelector("#budget-meal-container");


const budgetMeals = [
    {
        name: "Beans Porridge",
        image: "images/recipes/beans-porridge.webp",
        description: "A filling and affordable meal rich in protein and fibre.",
        estimatedCost: 2500,
        servings: 3
    },
    {
        name: "Jollof Rice",
        image: "images/recipes/jollof-rice.webp",
        description: "A popular Nigerian rice dish prepared with tomatoes and peppers.",
        estimatedCost: 4500,
        servings: 4
    },
    {
        name: "Yam and Egg Sauce",
        image: "images/recipes/yam-egg.webp",
        description: "Boiled yam served with a simple tomato and egg sauce.",
        estimatedCost: 3000,
        servings: 3
    },
    {
        name: "Coconut Rice",
        image: "images/recipes/coconut-rice.webp",
        description: "Rice cooked with coconut milk for a rich and satisfying flavour.",
        estimatedCost: 4000,
        servings: 4
    },
    {
        name: "Akara and Pap",
        image: "images/recipes/akara.webp",
        description: "A traditional Nigerian breakfast made with beans and pap.",
        estimatedCost: 1800,
        servings: 2
    },
    {
        name: "Ewa Agoyin",
        image: "images/recipes/ewa-agoyin.webp",
        description: "Soft mashed beans served with spicy pepper sauce.",
        estimatedCost: 2500,
        servings: 3
    }
];


function displayBudgetMeals(meals) {
    if (!budgetMealContainer) return;

    budgetMealContainer.innerHTML = "";

    meals.forEach((meal) => {
        const mealCard = document.createElement("article");
        mealCard.classList.add("budget-meal-card");

        const image = document.createElement("img");
        image.src = meal.image;
        image.alt = meal.name;
        image.width = 400;
        image.height = 280;
        image.loading = "lazy";

        const mealContent = document.createElement("div");
        mealContent.classList.add("budget-meal-content");

        mealContent.innerHTML = `
            <h3>${meal.name}</h3>
            <p>${meal.description}</p>
            <p class="recipe-meta">
                <strong>Estimated cost:</strong>
                ₦${meal.estimatedCost.toLocaleString("en-NG")}
            </p>
            <p>
                <strong>Servings:</strong> ${meal.servings}
            </p>
        `;

        mealCard.appendChild(image);
        mealCard.appendChild(mealContent);

        budgetMealContainer.appendChild(mealCard);
    });
}


displayBudgetMeals(budgetMeals);

// ========================================
// MEAL PLANNER FORM
// ========================================

const mealPlannerForm = document.querySelector("#meal-planner-form");
const mealPlanResult = document.querySelector("#meal-plan-result");
const mealPlanResultContent = document.querySelector("#meal-plan-result-content");

// Read submitted form information from the URL
function displayMealPlan() {
    if (!mealPlanResult || !mealPlanResultContent) return;

    const urlParameters = new URLSearchParams(window.location.search);

    if (!urlParameters.has("name")) return;

    const name = urlParameters.get("name") || "";
    const household = urlParameters.get("household") || "";
    const weeklyBudget = urlParameters.get("weeklyBudget") || "";
    const mealPreference = urlParameters.get("mealPreference") || "";
    const notes = urlParameters.get("notes") || "";

    const details = [
        ["Name", name],
        ["Household size", household],
        ["Weekly budget", `₦${Number(weeklyBudget).toLocaleString("en-NG")}`],
        ["Meal preference", mealPreference],
        ["Additional notes", notes]
    ];

    mealPlanResultContent.innerHTML = "";

    details.forEach(([label, value]) => {
        const paragraph = document.createElement("p");

        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;

        paragraph.appendChild(strong);
        paragraph.appendChild(document.createTextNode(value));

        mealPlanResultContent.appendChild(paragraph);
    });

    mealPlanResult.hidden = false;
}

if (mealPlannerForm) {
    mealPlannerForm.addEventListener("submit", (event) => {
        const weeklyBudgetInput = mealPlannerForm.querySelector(
            '[name="weeklyBudget"]'
        );

        if (weeklyBudgetInput && Number(weeklyBudgetInput.value) <= 0) {
            event.preventDefault();
            weeklyBudgetInput.setCustomValidity(
                "Please enter a weekly budget greater than zero."
            );
            weeklyBudgetInput.reportValidity();
        } else if (weeklyBudgetInput) {
            weeklyBudgetInput.setCustomValidity("");
        }
    });
}

displayMealPlan();
