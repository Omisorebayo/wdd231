
// Get the meal plan result elements
const resultContainer = document.querySelector("#meal-plan-result-content");
const confirmationMessage = document.querySelector("#confirmation-message");
const confirmationHeading = document.querySelector("#confirmation-heading");

// Read submitted form values from the URL
const urlParameters = new URLSearchParams(window.location.search);

// Get the submitted values
const name = urlParameters.get("name")?.trim() || "";
const household = urlParameters.get("household") || "";
const weeklyBudget = urlParameters.get("weeklyBudget") || "";
const mealPreference = urlParameters.get("mealPreference") || "";
const notes = urlParameters.get("notes")?.trim() || "";

// Check whether the required form details are available
const hasValidDetails =
    name !== "" &&
    Number.isInteger(Number(household)) &&
    Number(household) > 0 &&
    Number.isFinite(Number(weeklyBudget)) &&
    Number(weeklyBudget) > 0 &&
    mealPreference !== "";

// Display a message if the page was opened without valid form details
if (!hasValidDetails) {
    confirmationHeading.textContent = "No Meal Plan Details Found";

    confirmationMessage.textContent =
        "Please complete the meal planning form before viewing your summary.";

    const returnLink = document.createElement("a");
    returnLink.href = "budget.html";
    returnLink.textContent = "Go to the Budget Kitchen page";
    returnLink.classList.add("button", "button-primary");

    resultContainer.appendChild(returnLink);

} else {

    // Format the weekly budget as Nigerian naira
    const formattedBudget = Number(weeklyBudget).toLocaleString("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2
    });

    // Prepare the submitted details
    const mealPlanDetails = [
        ["Name", name],
        ["Number of people", household],
        ["Weekly food budget", formattedBudget],
        ["Preferred meal type", mealPreference],
        ["Additional notes", notes || "No additional notes provided."]
    ];

    // Create and display the submitted details
    mealPlanDetails.forEach(([label, value]) => {

        const detail = document.createElement("p");

        const detailLabel = document.createElement("strong");

        detailLabel.textContent = `${label}: `;

        const detailValue = document.createTextNode(value);

        detail.appendChild(detailLabel);
        detail.appendChild(detailValue);

        resultContainer.appendChild(detail);

    });

    confirmationMessage.textContent =
        `Thank you, ${name}. Your meal planning details have been received.`;

}
