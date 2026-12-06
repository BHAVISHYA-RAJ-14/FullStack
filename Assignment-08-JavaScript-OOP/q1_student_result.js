/**
 * Q1. Student Result Processing (reduce + Classes)
 * Demonstrates ES6 classes, Array.prototype.reduce(), and grade computation.
 */

class Student {
  constructor(name, marks) {
    if (!Array.isArray(marks) || marks.length === 0) {
      throw new Error(`Marks for ${name} must be a non-empty array.`);
    }
    this.name = name;
    this.marks = marks;
  }

  // Calculate average mark using reduce()
  calculateAverage() {
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
  }

  // Return grade (A / B / C / F) based on average score
  getGrade() {
    const avg = this.calculateAverage();
    if (avg >= 85) return "A";
    if (avg >= 70) return "B";
    if (avg >= 50) return "C";
    return "F";
  }

  printResult() {
    const avg = this.calculateAverage().toFixed(2);
    const grade = this.getGrade();
    console.log(
      `Student: ${this.name} | Marks: [${this.marks.join(", ")}] | Average: ${avg} | Grade: ${grade}`
    );
  }
}

// Test the Student class for 3 students
const students = [
  new Student("Aarav Sharma", [92, 88, 95, 90, 86]),
  new Student("Priya Nair", [74, 68, 79, 72, 75]),
  new Student("Rohan Verma", [42, 48, 39, 51, 44]),
];

console.log("=== Q1: Student Result Processing ===");
students.forEach((student) => student.printResult());
