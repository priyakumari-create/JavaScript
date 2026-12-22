// Practical 4 – Student Marks Calculator (Priya Kumari | RU-26-00135)

const MAX_MARKS = 100;
const PASS_MARKS = 33;
const SUBJECT_IDS = ["sub1", "sub2", "sub3", "sub4", "sub5"];

const form = document.getElementById("marksForm");
const nameInput = document.getElementById("studentName");
const calculateBtn = document.getElementById("calculateBtn");
const sampleBtn = document.getElementById("sampleBtn");
const resetBtn = document.getElementById("resetBtn");
const errorBanner = document.getElementById("errorBanner");

const emptyState = document.getElementById("emptyState");
const resultContent = document.getElementById("resultContent");
const resName = document.getElementById("resName");
const resTotal = document.getElementById("resTotal");
const resPercentage = document.getElementById("resPercentage");
const resGrade = document.getElementById("resGrade");
const gradeBadge = document.getElementById("gradeBadge");
const progressBar = document.getElementById("progressBar");
const resRemark = document.getElementById("resRemark");
const breakdownBody = document.getElementById("breakdownBody");

function clearErrors() {
  errorBanner.hidden = true;
  errorBanner.textContent = "";
  nameInput.classList.remove("is-invalid");
  document.getElementById("err-studentName").textContent = "";

  SUBJECT_IDS.forEach((id) => {
    const input = document.getElementById(id);
    input.classList.remove("is-invalid");
    document.getElementById(`err-${id}`).textContent = "";
  });
}

function setFieldError(inputEl, message) {
  inputEl.classList.add("is-invalid");
  const errorEl = document.getElementById(`err-${inputEl.id}`);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function validateInputs() {
  clearErrors();
  let isValid = true;

  const studentName = nameInput.value.trim();
  if (studentName.length === 0) {
    setFieldError(nameInput, "Please enter the student name.");
    isValid = false;
  }

  const subjects = [];
  SUBJECT_IDS.forEach((id) => {
    const input = document.getElementById(id);
    const label = input.dataset.subject || id;
    const rawValue = input.value.trim();

    if (rawValue === "") {
      setFieldError(input, "Marks are required.");
      isValid = false;
      return;
    }

    const numericValue = Number(rawValue);
    if (!Number.isFinite(numericValue)) {
      setFieldError(input, "Enter a valid number.");
      isValid = false;
      return;
    }

    if (numericValue < 0 || numericValue > MAX_MARKS) {
      setFieldError(input, `Marks must be between 0 and ${MAX_MARKS}.`);
      isValid = false;
      return;
    }

    subjects.push({ name: label, marks: numericValue });
  });

  if (!isValid) {
    errorBanner.textContent =
      "Please fix the highlighted fields. Ensure the student name is entered and all marks are within 0 to 100.";
    errorBanner.hidden = false;
    return null;
  }

  return { studentName, subjects };
}

function calculateTotals(subjects) {
  const total = subjects.reduce((sum, item) => sum + item.marks, 0);
  const maxTotal = subjects.length * MAX_MARKS;
  const percentage = (total / maxTotal) * 100;
  return { total, maxTotal, percentage };
}

function assignGrade(percentage) {
  if (percentage >= 90) {
    return { grade: "A+", badgeClass: "grade-pass-high", remark: "Outstanding performance! Excellent consistency." };
  } else if (percentage >= 80) {
    return { grade: "A", badgeClass: "grade-pass-high", remark: "Great result! Keep shining." };
  } else if (percentage >= 70) {
    return { grade: "B+", badgeClass: "grade-pass-mid", remark: "Very good work! Aim for Grade A next." };
  } else if (percentage >= 60) {
    return { grade: "B", badgeClass: "grade-pass-mid", remark: "Good performance. Keep practicing regularly." };
  } else if (percentage >= 50) {
    return { grade: "C", badgeClass: "grade-pass-low", remark: "Satisfactory. Focus on weaker topics." };
  } else if (percentage >= 40) {
    return { grade: "D", badgeClass: "grade-pass-low", remark: "Pass. Extra revision is recommended." };
  } else {
    return { grade: "F", badgeClass: "grade-fail", remark: "Needs improvement. Please review and try again." };
  }
}

function renderResult(studentName, subjects, totals, gradeInfo) {
  resName.textContent = studentName;
  resTotal.textContent = `${Number.isInteger(totals.total) ? totals.total : totals.total.toFixed(2)} / ${totals.maxTotal}`;
  resPercentage.textContent = `${totals.percentage.toFixed(2)}%`;
  resGrade.textContent = gradeInfo.grade;

  gradeBadge.textContent = gradeInfo.grade;
  gradeBadge.className = `grade-badge ${gradeInfo.badgeClass}`;
  progressBar.style.width = `${Math.min(100, Math.max(0, totals.percentage))}%`;

  const failedSubjects = subjects.filter((s) => s.marks < PASS_MARKS).length;
  resRemark.textContent =
    failedSubjects > 0 && gradeInfo.grade !== "F"
      ? `${gradeInfo.remark} (${failedSubjects} subject(s) below ${PASS_MARKS} marks.)`
      : gradeInfo.remark;

  breakdownBody.innerHTML = "";
  subjects.forEach((subject) => {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    nameCell.textContent = subject.name;

    const marksCell = document.createElement("td");
    marksCell.textContent = `${subject.marks} / ${MAX_MARKS}`;

    const statusCell = document.createElement("td");
    const passed = subject.marks >= PASS_MARKS;
    statusCell.textContent = passed ? "Pass" : "Fail";
    statusCell.className = passed ? "status-pass" : "status-fail";

    row.appendChild(nameCell);
    row.appendChild(marksCell);
    row.appendChild(statusCell);
    breakdownBody.appendChild(row);
  });

  emptyState.hidden = true;
  resultContent.hidden = false;
}

function handleCalculate() {
  const validated = validateInputs();
  if (!validated) return;
  const totals = calculateTotals(validated.subjects);
  const gradeInfo = assignGrade(totals.percentage);
  renderResult(validated.studentName, validated.subjects, totals, gradeInfo);
}

function handleLoadSample() {
  nameInput.value = "Priya Kumari";
  const sampleMarks = [94, 89, 91, 93, 95];
  SUBJECT_IDS.forEach((id, i) => {
    document.getElementById(id).value = sampleMarks[i];
  });
  handleCalculate();
}

function handleReset() {
  form.reset();
  clearErrors();
  breakdownBody.innerHTML = "";
  progressBar.style.width = "0%";
  resultContent.hidden = true;
  emptyState.hidden = false;
}

calculateBtn.addEventListener("click", handleCalculate);
sampleBtn.addEventListener("click", handleLoadSample);
resetBtn.addEventListener("click", handleReset);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleCalculate();
});
