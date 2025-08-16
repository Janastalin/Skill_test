window.addEventListener("load", () => {
    alert("Welcome to the Skills Test!");
    loadTheme();
    loadStudents();
});
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("change", () => {
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    if(savedTheme === "dark") {
        document.body.classList.add("dark");
        themeBtn.checked = true;
    } else {
        document.body.classList.remove("dark");
        themeBtn.checked = false;
    }
}
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    if(savedTheme === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
}
const studentTable = document.getElementById("studentTable");
const studentCount = document.getElementById("studentCount");
const form = document.getElementById("studentForm");
const formMessage = document.getElementById("formMessage");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const skill = document.getElementById("skill").value.trim();

    if(name === "" || age === "" || skill === "") {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
        return;
    }
    if (age<3 || age>25) {
    alert("Age must between 3 to 25");
    return;
    }
    addStudent(name, age, skill);
    formMessage.textContent = "Form submitted successfully!";
    formMessage.style.color = "green";
    form.reset();
});
function addStudent(name, age, skill) {
    addStudentToTable(name, age, skill);
    let students = JSON.parse(localStorage.getItem("students")) || [];
    students.push({name, age, skill});
    localStorage.setItem("students", JSON.stringify(students));
}
function addStudentToTable(name, age, skill) {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${name}</td><td>${age}</td><td>${skill}</td>`;
    studentTable.appendChild(row);
    updateCount();
}
function updateCount() {
    studentCount.textContent = studentTable.rows.length;
}
function loadStudents() {
    const students = JSON.parse(localStorage.getItem("students")) || [];
    students.forEach(s => addStudentToTable(s.name, s.age, s.skill));
    updateCount();
}
const contactForm = document.getElementById("contactForm");
const contactFormMessage = document.getElementById("contactFormMessage");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if(name === "" || email === "" || message === "") {
        contactFormMessage.textContent = "Please fill in all fields.";
        contactFormMessage.style.color = "red";
        return;
    }

    contactFormMessage.textContent = "Message sent successfully!";
    contactFormMessage.style.color = "green";
    contactForm.reset();
});
