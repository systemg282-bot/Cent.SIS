const REQUESTS_KEY = "central-system-enrollment-requests";
const STUDENTS_KEY = "central-system-students";

const enrollmentForm = document.getElementById("enrollment-form");
const enrollmentStatus = document.getElementById("enrollment-status");

function readRecords(key) {
    return JSON.parse(localStorage.getItem(key) || "[]");
}

function normalize(value) {
    return value.trim().toLowerCase();
}

enrollmentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const formData = new FormData(enrollmentForm);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
        enrollmentStatus.textContent = "The passwords do not match.";
        return;
    }

    const requests = readRecords(REQUESTS_KEY);
    const students = readRecords(STUDENTS_KEY);
    const username = formData.get("username").trim();
    const email = formData.get("email").trim();
    const accountAlreadyExists = [...requests, ...students].some(function (record) {
        return normalize(record.username) === normalize(username)
            || normalize(record.email) === normalize(email);
    });

    if (accountAlreadyExists) {
        enrollmentStatus.textContent = "That username or email is already in use.";
        return;
    }

    requests.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        firstName: formData.get("firstName").trim(),
        lastName: formData.get("lastName").trim(),
        dateOfBirth: formData.get("dateOfBirth"),
        email,
        phone: formData.get("phone").trim(),
        gradeLevel: formData.get("gradeLevel"),
        address: formData.get("address").trim(),
        username,
        password,
        submittedAt: new Date().toISOString()
    });

    localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
    window.location.href = "index.html";
});