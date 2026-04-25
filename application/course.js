class Course {
  constructor(department, number, name, credits) {
    this.department = department;
    this.number = number;
    this.name = name;
    this.credits = credits;
  }

  toString() {
    return `${this.name}, ${this.department} ${this.number} (${this.credits} credits)`;
  }
}

export default Course;
