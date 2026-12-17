const form = document.querySelector("#introduction-form");
const output = document.querySelector("#introduction-output");
const studentStatus = document.querySelector("#student-status");
const courseInput = document.querySelector("#course");
const schoolInput = document.querySelector("#school");
const courseField = courseInput?.closest(".form-field");
const schoolField = schoolInput?.closest(".form-field");

if (!form || !output || !studentStatus || !courseInput || !schoolInput || !courseField || !schoolField) {
  throw new Error("The introduction form, student status, course, school, or output element is missing.");
}

function generateIntroduction({ name, age, course, school, hobby, studentStatus }) {
  const studentDetails = studentStatus === "yes"
    ? `I am currently a student studying ${course} at ${school}.`
    : "I am not a student.";

  return `Hello, my name is ${name}. I am ${age} years old. ${studentDetails} In my free time, I enjoy ${hobby}.`;
}

function updateStudentFields() {
  const isStudent = studentStatus.value === "yes";
  courseField.hidden = !isStudent;
  schoolField.hidden = !isStudent;
  courseInput.required = isStudent;
  schoolInput.required = isStudent;
}

studentStatus.addEventListener("change", updateStudentFields);
updateStudentFields();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const introduction = generateIntroduction({
    name: formData.get("name").trim(),
    age: formData.get("age"),
    course: formData.get("course").trim(),
    school: formData.get("school").trim(),
    hobby: formData.get("hobby").trim(),
    studentStatus: formData.get("student-status"),
  });

  output.textContent = introduction;
  output.hidden = false;
});

