const accounts = {
    admin: {
        password: "admin",
        destination: "administration.html"
    },
};

const form = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("login-button");
const loginStatus = document.getElementById("login-status");

function getMatchingAccount() {
    const username = usernameInput.value.trim();
    const account = accounts[username];
    if (account && passwordInput.value === account.password) {
        return account;
    }

    const approvedFaculty = JSON.parse(localStorage.getItem("central-system-faculty") || "[]");
    const facultyAccount = approvedFaculty.find(function (faculty) {
        return faculty.username.toLowerCase() === username.toLowerCase()
            && faculty.password === passwordInput.value;
    });
    return facultyAccount ? { destination: "faculty.html" } : null;
}

function updateLoginState() {
    const matchingAccount = getMatchingAccount();
    loginButton.disabled = !matchingAccount;
    loginStatus.textContent = matchingAccount
        ? "Credentials accepted. You can log in."
        : usernameInput.value && passwordInput.value
            ? "Username or password is incorrect."
            : "";
}

usernameInput.addEventListener("input", updateLoginState);
passwordInput.addEventListener("input", updateLoginState);

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const matchingAccount = getMatchingAccount();
    if (!matchingAccount) {
        updateLoginState();
        return;
    }
    window.location.href = matchingAccount.destination;
});
