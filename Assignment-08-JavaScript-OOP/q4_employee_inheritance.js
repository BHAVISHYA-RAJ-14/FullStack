/**
 * Q4. Employee Inheritance
 * Demonstrates class inheritance, method overriding, and runtime polymorphism.
 */

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    console.log(`${this.name} is handling daily tasks in the ${this.department} department.`);
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  // Override work() method from Employee
  work() {
    console.log(
      `${this.name} is leading a team of ${this.teamSize} in the ${this.department} department and reviewing project milestones.`
    );
  }
}

console.log("=== Q4: Employee Inheritance & Polymorphism ===");

// Array holding both Employee and Manager instances
const staffList = [
  new Employee("Karan Mehta", "Engineering"),
  new Manager("Sneha Kapoor", "Engineering", 8),
  new Employee("Divya Iyer", "Design"),
  new Manager("Vikram Rao", "Product", 5),
];

// Runtime polymorphism: the resolved work() method depends on the actual object type
staffList.forEach((person) => person.work());
