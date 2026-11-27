
// Set the current date and time in the hidden form field
const timestampField = document.querySelector("#timestamp");

if (timestampField) {
    timestampField.value = new Date().toISOString();
}

// Open membership benefit dialogs
const membershipLinks = document.querySelectorAll(".membership-link");

membershipLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const dialogId = link.dataset.dialog;
        const dialog = document.getElementById(dialogId);

        if (dialog) {
            dialog.showModal();
        }
    });
});

// Close membership benefit dialogs
const closeButtons = document.querySelectorAll(".close-dialog");

closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const dialog = button.closest("dialog");

        if (dialog) {
            dialog.close();
        }
    });
});
