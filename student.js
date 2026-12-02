const STUDENTS_KEY = "central-system-students";
const SCHEDULES_KEY = "central-system-class-schedules";

const loginForm = document.getElementById("student-login-form");
const loginPanel = document.getElementById("student-login");
const studentPortal = document.getElementById("student-portal");
const loginStatus = document.getElementById("student-login-status");
const sections = Array.from(document.querySelectorAll(".student-panel"));
let currentStudent = null;

function renderSchedules() {
    const schedules = JSON.parse(localStorage.getItem(SCHEDULES_KEY) || "[]");
    const studentSchedules = schedules.filter(function (schedule) {
        return schedule.studentUsername.toLowerCase() === currentStudent.username.toLowerCase();
    }).sort(function (first, second) {
        return first.dayIndex - second.dayIndex || first.startTime.localeCompare(second.startTime);
    });

    [
        document.getElementById("student-schedule-rows"),
        document.getElementById("student-attendance-rows")
    ].forEach(function (body) {
        body.replaceChildren();
        if (studentSchedules.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 5;
            cell.textContent = "No class schedules have been posted for you yet.";
            row.appendChild(cell);
            body.appendChild(row);
            return;
        }

        studentSchedules.forEach(function (schedule) {
            const row = document.createElement("tr");
            [
                schedule.className,
                schedule.day,
                `${schedule.startTime} - ${schedule.endTime}`,
                schedule.room,
                schedule.instructor
            ].forEach(function (value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });
            body.appendChild(row);
        });
    });
}

function showSection(sectionId) {
    sections.forEach(function (section) {
        section.hidden = section.id !== sectionId;
    });
    document.querySelectorAll(".student-sidebar nav a").forEach(function (link) {
        const isActive = link.dataset.section === sectionId;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
    if (sectionId === "student-schedule" || sectionId === "student-attendance") {
        renderSchedules();
    }
}

document.querySelectorAll(".student-sidebar nav a").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        showSection(link.dataset.section);
    });
});

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const username = document.getElementById("student-username").value.trim().toLowerCase();
    const password = document.getElementById("student-password").value;
    const students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "[]");
    const student = students.find(function (record) {
        return record.username.toLowerCase() === username && record.password === password;
    });

    if (!student) {
        loginStatus.textContent = "The username or password is incorrect, or the enrollment request has not been approved.";
        return;
    }

    currentStudent = student;
    document.getElementById("account-name").textContent = `${student.firstName} ${student.lastName}`;
    document.getElementById("account-id").textContent = student.studentId;
    document.getElementById("account-grade-level").textContent = student.gradeLevel || student.program || "Not provided";
    document.getElementById("account-section").textContent = student.section || "Not assigned";
    document.getElementById("account-email").textContent = student.email;
    loginStatus.textContent = "";
    loginPanel.hidden = true;
    studentPortal.hidden = false;
    showSection("student-overview");
});

window.addEventListener("storage", function (event) {
    if (event.key !== STUDENTS_KEY || !currentStudent) {
        return;
    }

    const students = JSON.parse(event.newValue || "[]");
    const updatedStudent = students.find(function (student) {
        return student.username.toLowerCase() === currentStudent.username.toLowerCase();
    });
    if (updatedStudent) {
        currentStudent = updatedStudent;
        document.getElementById("account-section").textContent = updatedStudent.section || "Not assigned";
    }
});

document.getElementById("student-logout").addEventListener("click", function () {
    loginForm.reset();
    currentStudent = null;
    loginPanel.hidden = false;
    studentPortal.hidden = true;
});
