function processStudents(students) {
  return students
    .filter(student => student.marks > 60)
    .sort((a, b) => b.marks - a.marks)
    .map(student => student.name);
}

const students = [
  { name: "Meenu", marks: 58 },
  { name: "Jaanu", marks: 85 },
  { name: "sushu", marks: 92 },
  { name: "David", marks: 45 },
  { name: "Emma", marks: 76 },
  { name: "Frank", marks: 63 },
  { name: "Gracy", marks: 89 },
  { name: "Hanu", marks: 95 },
  { name: "Ian", marks: 54 },
  { name: "Jack", marks: 79 },
  { name: "Kate", marks: 67 },
  { name: "Leo", marks: 88 },
  { name: "Mia", marks: 91 },
  { name: "Emma", marks: 72 },
  { name: "Emily", marks: 82 }
];

console.log(processStudents(students));