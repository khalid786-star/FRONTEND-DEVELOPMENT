// Simple TypeScript interface and helper function example.
interface StudentScore {
  name: string;
  marks: number;
}

function isPass(student: StudentScore): boolean {
  return student.marks >= 35;
}

const sampleStudent: StudentScore = { name: "Kiran", marks: 81 };
console.log(sampleStudent.name, "Passed:", isPass(sampleStudent));
