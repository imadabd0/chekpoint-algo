const students = [
    {
        name: "Ali",
        age: 15,
        grade: "9th"
    },
    {
        name: "Sara",
        age: 16,
        grade: "10th"
    },
    {
        name: "Omar",
        age: 14,
        grade: "8th"
    }
];

console.log(students);

console.log(students[0].name);

console.log(students[2].grade);

students[1].age = 17;

students[0].city = "Algiers";

delete students[2].grade;

console.log(students);

for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}