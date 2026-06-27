// Form
const form = document.getElementById("student-onboarding-form");

// Input Fields
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const experience = document.getElementById("experience");
const learningGoal = document.getElementById("learning-goal");
const courseSelect = document.getElementById("course-select");

// Messages
const courseStatus = document.getElementById("course-status");
const errorMessage = document.getElementById("error-message");

// Summary Section
const confirmationSummary = document.getElementById("confirmation-summary");

const summaryName = document.getElementById("summary-name");
const summaryEmail = document.getElementById("summary-email");
const summaryExperience = document.getElementById("summary-experience");
const summaryCourse = document.getElementById("summary-course");
const summaryGoal = document.getElementById("summary-goal");

// Button
const startAgainButton = document.getElementById("start-again-button");

// Load Courses
async function loadCourses() {

    try {

        courseStatus.textContent = "Loading courses...";

        const response = await fetch("data/courses.json");

        const courses = await response.json();

        courseSelect.innerHTML = `
            <option value="">Select a course</option>
        `;

        courses.forEach(course => {

            const option = document.createElement("option");

            option.value = course.title;

            option.textContent = course.title;

            courseSelect.appendChild(option);

        });

        courseStatus.textContent = "";

    }

    catch (error) {

        courseStatus.textContent =
            "Courses could not be loaded. Please refresh the page.";

    }

}
// Validate Form
function validateForm() {

    // Clear old error message
    errorMessage.textContent = "";

    // Name Validation
    if (fullName.value.trim().length < 2) {

        errorMessage.textContent = "Please enter your full name.";

        return false;
    }

    // Email Validation
    if (!email.value.includes("@") || !email.value.includes(".")) {

        errorMessage.textContent = "Please enter a valid email address.";

        return false;
    }

    // Experience Validation
    if (experience.value === "") {

        errorMessage.textContent = "Please select your experience.";

        return false;
    }

    // Learning Goal Validation
    const goal = learningGoal.value.trim();

    if (goal.length < 10 || goal.length > 150) {

        errorMessage.textContent =
            "Please describe your goal using 10 to 150 characters.";

        return false;
    }

    // Course Validation
    if (courseSelect.value === "") {

        errorMessage.textContent = "Please select a course.";

        return false;
    }

    return true;

}

// Display Summary
function displaySummary() {

    // Put user data into summary
    summaryName.textContent = fullName.value;
    summaryEmail.textContent = email.value;
    summaryExperience.textContent = experience.value;
    summaryCourse.textContent = courseSelect.value;
    summaryGoal.textContent = learningGoal.value;

    // Hide the form
    form.style.display = "none";

    // Show confirmation summary
    confirmationSummary.style.display = "block";

}

loadCourses();

// Form Submit
form.addEventListener("submit", function (event) {

    // Stop page refresh
    event.preventDefault();

    // Check validation
    if (!validateForm()) {
        return;
    }

    // Show summary
    displaySummary();

});

// Start Again Button
startAgainButton.addEventListener("click", startAgain);

// Start Again Function
function startAgain() {

    // Reset the form
    form.reset();

    // Clear any error message
    errorMessage.textContent = "";

    // Hide confirmation summary
    confirmationSummary.style.display = "none";

    // Show the form again
    form.style.display = "block";

}

