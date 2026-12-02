const FACULTY_REQUESTS_KEY = "central-system-faculty-requests";
const FACULTY_KEY = "central-system-faculty";

const registrationForm = document.getElementById("faculty-registration-form");
const registrationStatus = document.getElementById("faculty-registration-status");

function readRecords(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}

function normalize(value) {
    return value.trim().toLowerCase();
}

registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const formData = new FormData(registrationForm);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
        registrationStatus.textContent = "The passwords do not match.";
        return;
    }

    const username = formData.get("username").trim();
    const email = formData.get("email").trim();
    if (normalize(username) === "admin") {
        registrationStatus.textContent = "That username is reserved. Please choose another one.";
        return;
    }

    const requests = readRecords(FACULTY_REQUESTS_KEY);
    const faculty = readRecords(FACULTY_KEY);
    const accountAlreadyExists = [...requests, ...faculty].some(function (record) {
        return normalize(record.username) === normalize(username)
            || normalize(record.email) === normalize(email);
    });

    if (accountAlreadyExists) {
        registrationStatus.textContent = "That username or email is already in use.";
        return;
    }

    requests.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        firstName: formData.get("firstName").trim(),
        lastName: formData.get("lastName").trim(),
        email,
        phone: formData.get("phone").trim(),
        department: formData.get("department").trim(),
        username,
        password,
        submittedAt: new Date().toISOString()
    });
    localStorage.setItem(FACULTY_REQUESTS_KEY, JSON.stringify(requests));
    registrationForm.reset();
    registrationStatus.textContent = "Your registration request was sent to administration for review.";
});
