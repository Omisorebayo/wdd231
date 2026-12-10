
// ========================================
// BUDGET CALCULATOR
// ========================================

const budgetForm = document.querySelector("#budget-calculator");
const availableBudget = document.querySelector("#available-budget");
const budgetPeriod = document.querySelector("#budget-period");
const calculatorResult = document.querySelector("#calculator-result");
const budgetSummary = document.querySelector("#budget-summary");

if (
    budgetForm &&
    availableBudget &&
    budgetPeriod &&
    calculatorResult &&
    budgetSummary
) {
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

        const heading = document.createElement("h3");
        heading.textContent = meal.name;

        const description = document.createElement("p");
        description.textContent = meal.description;

        const cost = document.createElement("p");
        cost.classList.add("recipe-meta");

        const costLabel = document.createElement("strong");
        costLabel.textContent = "Estimated cost: ";

        cost.appendChild(costLabel);
        cost.appendChild(
            document.createTextNode(
                `₦${meal.estimatedCost.toLocaleString("en-NG")}`
            )
        );

        const servings = document.createElement("p");

        const servingsLabel = document.createElement("strong");
        servingsLabel.textContent = "Servings: ";

        servings.appendChild(servingsLabel);
        servings.appendChild(
            document.createTextNode(String(meal.servings))
        );

        mealContent.appendChild(heading);
        mealContent.appendChild(description);
        mealContent.appendChild(cost);
        mealContent.appendChild(servings);

        mealCard.appendChild(image);
        mealCard.appendChild(mealContent);

        budgetMealContainer.appendChild(mealCard);
    });
}


displayBudgetMeals(budgetMeals);


// ========================================
// MEAL PLANNER FORM VALIDATION
// ========================================

const mealPlannerForm = document.querySelector("#meal-planner-form");

if (mealPlannerForm) {
    const weeklyBudgetInput = mealPlannerForm.querySelector(
        '[name="weeklyBudget"]'
    );

    if (weeklyBudgetInput) {
        weeklyBudgetInput.addEventListener("input", () => {
            weeklyBudgetInput.setCustomValidity("");
        });

        mealPlannerForm.addEventListener("submit", (event) => {

            if (Number(weeklyBudgetInput.value) <= 0) {
                event.preventDefault();

                weeklyBudgetInput.setCustomValidity(
                    "Please enter a weekly budget greater than zero."
                );

                weeklyBudgetInput.reportValidity();
            }

        });
    }
}
