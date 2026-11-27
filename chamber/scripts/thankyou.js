
// Get the submitted form information from the URL
const params = new URLSearchParams(window.location.search);

// Retrieve a submitted value and display it safely
function displayFormValue(parameterName, elementId) {
    const element = document.querySelector(`#${elementId}`);

    if (element) {
        const value = params.get(parameterName);
        element.textContent = value ? value : "Not provided";
    }
}

// Display all required form information
displayFormValue("firstName", "display-firstName");
displayFormValue("lastName", "display-lastName");
displayFormValue("email", "display-email");
displayFormValue("phone", "display-phone");
displayFormValue("organization", "display-organization");

// Display the timestamp
const timestampElement = document.querySelector("#display-timestamp");
const timestampValue = params.get("timestamp");

if (timestampElement) {
    if (timestampValue) {
        const date = new Date(timestampValue);

        timestampElement.textContent = isNaN(date.getTime())
            ? timestampValue
            : date.toLocaleString();
    } else {
        timestampElement.textContent = "Not available";
    }
}
