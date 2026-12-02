const facultyBtn = document.getElementById("faculty");
const studentBtn = document.getElementById("student");

facultyBtn.addEventListener("click", () => {
    window.location.href = "facultylogin.html";
});

studentBtn.addEventListener("click", () => {
    window.location.href = "student.html";
});
