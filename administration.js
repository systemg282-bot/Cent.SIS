const modulePages = {
  "Enrollment Management": {
    title: "Enrollment Management",
    columns: ["Application ID", "Student Name", "Grade Level", "Date Submitted", "Status"],
    empty: "No enrollment requests yet."
  },
  "Student Records": {
    title: "Students",
    filter: `
      <div class="module-filter">
        <label for="yearLevel">View year level</label>
        <select id="yearLevel">
          <option>All year levels</option>
          <option>Grade 1</option>
          <option>Grade 2</option>
          <option>Grade 3</option>
          <option>Grade 4</option>
          <option>Grade 5</option>
          <option>Grade 6</option>
        </select>
      </div>
      <p class="module-description">
        Assign a section to each student. Students can share the same section name.
      </p>
    `,
    columns: ["Student ID", "Name", "Email", "Grade Level", "Username", "Section"],
    empty: "No students have been approved yet."
  },
  "Section Management": {
    title: "Section Management",
    columns: ["Section", "Grade Level", "Class Adviser", "Student Count"],
    empty: "No sections have been added yet."
  },
  "Faculty Management": {
    title: "Faculty Management",
    columns: ["Faculty ID", "Name", "Email", "Username", "Subject"],
    empty: "No faculty records have been added yet."
  },
  "Class Scheduling": {
    title: "Class Scheduling",
    columns: ["Day", "Time", "Subject", "Teacher", "Section", "Room"],
    empty: "No class schedules have been added yet."
  },
  "Attendance Monitoring": {
    title: "Attendance Monitoring",
    columns: ["Date", "Student", "Grade Level", "Section", "Status"],
    empty: "No attendance records have been added yet."
  },
  "Absence Letters": {
    title: "Absence Letters",
    columns: ["Student", "Date of Absence", "Reason", "Date Submitted", "Status"],
    empty: "No absence letters have been submitted yet."
  },
  "Reports": {
    title: "Reports",
    columns: ["Report Name", "Date Generated", "Prepared By"],
    empty: "No reports have been generated yet."
  }
};

function initializeLogin() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const message = document.getElementById("message");

  if (!usernameInput || !passwordInput || !message) {
    console.error("Login form is missing a required field or message element.");
    return;
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (usernameInput.value.trim() === "admin" && passwordInput.value === "admin") {
      message.textContent = "Login successful!";
      message.className = "message success";

      window.setTimeout(() => {
        window.location.href = "../dashboard.html";
      }, 500);
    } else {
      message.textContent = "Incorrect username or password.";
      message.className = "message error";
    }
  });
}

function initializeDashboard() {
  const content = document.querySelector(".content");
  const app = document.getElementById("app");
  if (!content || !app) return;

  let moduleView = document.getElementById("moduleView");

  if (!moduleView) {
    moduleView = document.createElement("section");
    moduleView.id = "moduleView";
    moduleView.hidden = true;
    content.append(moduleView);
  }

  const dashboardContent = [...content.children].filter((item) => item !== moduleView);
  const moduleLinks = document.querySelectorAll(".sidebar .nav:not(.logout) a");

  function showDashboard(activeLink) {
    dashboardContent.forEach((item) => {
      item.hidden = false;
    });
    moduleView.hidden = true;

    moduleLinks.forEach((link) => {
      link.classList.toggle("active", link === activeLink);
    });

    app.classList.remove("sidebar-open");
  }

  function showModule(label, activeLink) {
    if (label === "Dashboard") {
      showDashboard(activeLink);
      return;
    }

    if (label === "Account Settings") {
      moduleView.innerHTML = `
        <article class="panel">
          <h2>Account Settings</h2>
          <form class="module-settings" id="settingsForm">
            <label>Full name<input type="text" autocomplete="name"></label>
            <label>Email<input type="email" autocomplete="email"></label>
            <label>Username<input type="text" autocomplete="username"></label>
            <label>Current password<input type="password" autocomplete="current-password"></label>
            <label>New password<input type="password" autocomplete="new-password"></label>
            <button type="submit">Save Settings</button>
            <p class="module-description" id="settingsMessage" aria-live="polite"></p>
          </form>
        </article>
      `;

      document.getElementById("settingsForm").addEventListener("submit", (event) => {
        event.preventDefault();
        document.getElementById("settingsMessage").textContent =
          "Account settings are not connected yet.";
      });
    } else {
      const page = modulePages[label];
      if (!page) return;

      const headings = page.columns.map((column) => `<th>${column}</th>`).join("");

      moduleView.innerHTML = `
        <article class="panel">
          <h2>${page.title}</h2>
          ${page.filter || ""}
          <div class="table-wrap">
            <table>
              <thead><tr>${headings}</tr></thead>
              <tbody>
                <tr class="module-empty">
                  <td colspan="${page.columns.length}">${page.empty}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      `;
    }

    dashboardContent.forEach((item) => {
      item.hidden = true;
    });
    moduleView.hidden = false;

    moduleLinks.forEach((link) => {
      link.classList.toggle("active", link === activeLink);
    });

    app.classList.remove("sidebar-open");
  }

  moduleLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const label = link.textContent
        .trim()
        .replace(/^[^A-Za-z]+/, "")
        .trim();

      if (label === "Dashboard" || modulePages[label] || label === "Account Settings") {
        event.preventDefault();
        showModule(label, link);
      }
    });
  });
}

function initialize() {
  initializeLogin();
  initializeDashboard();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize, { once: true });
} else {
  initialize();
}