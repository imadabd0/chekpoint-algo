let userAge = parseFloat(prompt("Please enter your age:"));
console.log("User age is:", userAge);
let userHeight = parseFloat(prompt("Please enter your height in meters:"));
console.log ("User height is:", userHeight);
if (userAge >= 12 && userHeight >= 140) {
    alert("You are eligible to ride !"); 
} else {
    alert("Sorry, you are not eligible to ride.");
}