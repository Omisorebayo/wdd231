
// Array containing the Web and Computer Programming courses
const courses = [
    {
        subject: "CSE",
        number: 110,
        title: "Introduction to Programming",
        credits: 2,
        completed: true,
        certificate: "Web and Computer Programming",
        description: "Introduces fundamental programming concepts, problem-solving, variables, expressions, decisions, loops, and functions.",
        technology: ["Python"]
    },
    {
        subject: "WDD",
        number: 130,
        title: "Web Fundamentals",
        credits: 2,
        completed: true,
        certificate: "Web and Computer Programming",
        description: "Introduces the fundamentals of web development and the creation of websites using HTML and CSS.",
        technology: ["HTML", "CSS"]
    },
    {
        subject: "CSE",
        number: 111,
        title: "Programming with Functions",
        credits: 2,
        completed: true,
        certificate: "Web and Computer Programming",
        description: "Develops programming skills through functions, data structures, and problem-solving techniques.",
        technology: ["Python"]
    },
    {
        subject: "CSE",
        number: 210,
        title: "Programming with Classes",
        credits: 2,
        completed: true,
        certificate: "Web and Computer Programming",
        description: "Introduces object-oriented programming concepts, including classes, objects, encapsulation, and inheritance.",
        technology: ["C#"]
    },
    {
        subject: "WDD",
        number: 131,
        title: "Dynamic Web Fundamentals",
        credits: 2,
        completed: true,
        certificate: "Web and Computer Programming",
        description: "Introduces dynamic web development using JavaScript, HTML, and CSS to create interactive websites.",
        technology: ["HTML", "CSS", "JavaScript"]
    },
    {
        subject: "WDD",
        number: 231,
        title: "Web Frontend Development I",
        credits: 2,
        completed: false,
        certificate: "Web and Computer Programming",
        description: "Develops frontend web programming skills through modern JavaScript, APIs, and dynamic web content.",
        technology: ["HTML", "CSS", "JavaScript"]
    }
];


// Select the HTML elements
const courseContainer = document.querySelector("#courseContainer");
const creditTotal = document.querySelector("#creditTotal");
const courseDetails = document.querySelector("#courseDetails");


// Function to display course details in a modal
function displayCourseDetails(course) {

    courseDetails.innerHTML = `
        <button id="closeModal" type="button" aria-label="Close">
            &times;
        </button>

        <h2>${course.subject} ${course.number}</h2>

        <h3>${course.title}</h3>

        <p><strong>Credits:</strong> ${course.credits}</p>

        <p><strong>Certificate:</strong> ${course.certificate}</p>

        <p>${course.description}</p>

        <p><strong>Technologies:</strong>
            ${course.technology.join(", ")}
        </p>
    `;

    // Open the modal
    courseDetails.showModal();

    // Close the modal when the close button is clicked
    courseDetails.querySelector("#closeModal").addEventListener("click", () => {
        courseDetails.close();
    });
}


// Close the modal when the user clicks outside its content
courseDetails.addEventListener("click", (event) => {

    if (event.target === courseDetails) {
        courseDetails.close();
    }

});


// Function to display courses
function displayCourses(courseList) {

    // Clear previous course cards
    courseContainer.innerHTML = "";

    // Loop through each course
    courseList.forEach(course => {

        // Create a course card as a button
        const courseCard = document.createElement("button");
        courseCard.type = "button";

        // Add the course-card class
        courseCard.classList.add("course-card");

        // Add completed class if the course is completed
        if (course.completed) {
            courseCard.classList.add("completed");
        }

        // Add an accessible label
        courseCard.setAttribute(
            "aria-label",
            `View details for ${course.subject} ${course.number}`
        );

        // Display only the course subject and number
        courseCard.textContent = `${course.subject} ${course.number}`;

        // Open course details when the card is clicked
        courseCard.addEventListener("click", () => {
            displayCourseDetails(course);
        });

        // Add the course card to the container
        courseContainer.appendChild(courseCard);

    });


    // Calculate the total credits of displayed courses
    const totalCredits = courseList.reduce(
        (total, course) => total + course.credits,
        0
    );

    // Display the total credits
    creditTotal.textContent = `Total Credits: ${totalCredits}`;

}


// Display all courses
document.querySelector("#allCourses").addEventListener("click", () => {
    displayCourses(courses);
});


// Filter and display WDD courses
document.querySelector("#wddCourses").addEventListener("click", () => {

    const wddCourses = courses.filter(course =>
        course.subject === "WDD"
    );

    displayCourses(wddCourses);

});


// Filter and display CSE courses
document.querySelector("#cseCourses").addEventListener("click", () => {

    const cseCourses = courses.filter(course =>
        course.subject === "CSE"
    );

    displayCourses(cseCourses);

});


// Display all courses when the page loads
displayCourses(courses);
