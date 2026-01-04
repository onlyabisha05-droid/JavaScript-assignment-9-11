var city = prompt("Enter city name:");

if (city.toLowerCase() === "karachi") {
    alert("Welcome to the city of lights!");
}
var gender = prompt("Enter your gender (male/female):");
if (gender.toLowerCase() === "male") {
    alert("Good Morning Sir.");
}  
else if (gender.toLowerCase() === "female") {
    alert("Good Morning Ma'am.");
}
var signalColor = prompt("Enter traffic signal color (red/yellow/green):").toLocaleLowerCase();
if (signalColor.toLowerCase() === "red") {
    alert("Must Stop");
}
else if (signalColor.toLowerCase() === "yellow") {
    alert("Ready to move");
}
else if (signalColor.toLowerCase() === "green") {
    alert("Move now");
}
var fuel = parseFloat(prompt("Enter remaining fuel in car (in liters):"));
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}
var sub1 = +prompt("Enter marks for subject 1:");
var sub2 = +prompt("Enter marks for subject 2:");
var sub3 = +prompt("Enter marks for subject 3:");
var totalMarks = +prompt("Enter total marks:");
var obtainedMarks = sub1 + sub2 + sub3;
var percentage = (obtainedMarks / totalMarks) * 100;
var grade, remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}   
document.write("<h1>Marks Sheet</h1>");
document.write("<table border='1' align='center' cellpadding='10' cellspacing='15' width='50%' bgcolor='gray'>");
document.write("<tr><td>Total Marks: " + totalMarks + "</td></tr>");
document.write("<tr><td>Marks Obtained: " + obtainedMarks + "</td></tr>");
document.write("<tr><td>Percentage: " + percentage.toFixed(2) + "%</td></tr>");
document.write("<tr><td>Grade: " + grade + "</td></tr>");
document.write("<tr><td>Remarks: " + remarks + "</td></tr>");
var secretNumber = 7;
var userGuess = +prompt("Guess the secret number (between 1 and 10):");
if (userGuess === secretNumber) {
    alert("Bingo! Correct answer.");
}
else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
    alert("Close enough to the correct answer.");
}
var number = +prompt("Enter a number to check if it's divisible by 3:");
if (number % 3 === 0) {
    alert(number + " is divisible by 3.");
} else {
    alert(number + " is not divisible by 3.");
}
var number = +prompt("Enter a number to check if it's even or odd:");
if (number % 2 === 0) {
    alert(number + " is an even number.");
} else {
    alert(number + " is an odd number.");
}
var temperature = +prompt("Enter the temperature:");
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The weather today is normal.");
} else if (temperature > 20) {
    alert("Today's weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today's weather is so cool.");
}