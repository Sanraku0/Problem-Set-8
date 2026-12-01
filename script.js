let userName = "Juma-Akhunov Amir";
const courseName = "Computer Science 50";
let userAge = 17;
let isStudent = true;

console.log(typeof userName);
console.log(typeof courseName);
console.log(typeof userAge);
console.log(typeof isStudent);

if (userAge >= 18) {
    console.log("You are an adult student.");
} else {
    console.log("You are under 18.");
}

const topics = ["HTML", "CSS", "JavaScript", "Python", "Git"];
for (const topic of topics) {
    console.log(topic);
}

function greetUser(name) {
    return `Hello, ${name}!`;
}

function calculateProgress(completed, total) {
    return Math.round((completed / total) * 100);
}

const getCourseStatus = (progress) => {
    if (progress >= 100) return "Completed";
    if (progress > 0) return "In Progress";
    return "Not Started";
};

const progress = calculateProgress(99, 100);
console.log(greetUser(userName));
console.log(`Learning Progress: ${progress}%`);
console.log(`Status: ${getCourseStatus(progress)}`);

const user = {
    name: "Juma-Akhunov",
    surname: "Amir",
    age: 17,
    course: "Computer Science 50"
};

const welcomeMessage = document.getElementById("welcomeMessage");
const showButton = document.getElementById("showButton");
const progressButton = document.getElementById("progressButton");
const profileInfo = document.getElementById("profileInfo");

showButton.addEventListener("click", () => {
    const fullName = `${user.surname} ${user.name}`;
    welcomeMessage.textContent = greetUser(fullName);
    profileInfo.textContent =
        `Name: ${fullName}\nAge: ${user.age}\nCourse: ${user.course}`;
});

progressButton.addEventListener("click", () => {
    const percent = calculateProgress(99, 100);
    profileInfo.textContent =
        `Learning Progress: ${percent}%\nStatus: ${getCourseStatus(percent)}`;
});