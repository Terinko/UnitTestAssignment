/* eslint-disable no-undef */
import CourseOffering from "./application/course-offering.js";
import Course from "./application/course.js";
import Student from "./application/student.js";
import Instructor from "./application/instructor.js";

describe("CourseOffering Simplified Tests", () => {
  const course = new Course("SER", "330", "Software Engineering", 3);
  const student = new Student("Doe", "John", {}, "1/1/2000", "jdoe");
  const instructor = new Instructor("Smith", "Jane", {}, "1/1/1980", "jsmith");

  test("givenValidSetupthenRegistersAndRetrievesSuccessfully", () => {
    const offering = new CourseOffering(course, "01", "2024", "Fall");

    offering.register_students([student]);

    expect(offering.get_students()).toContain(student);
    expect(student.courseList).toContain(offering);
  });

  test("givenGradesthenHandlesValidAndInvalidCases", () => {
    const offering = new CourseOffering(course, "01", "2024", "Fall");
    offering.register_students([student]);

    offering.submit_grade(student, "A");
    expect(offering.get_grade(student)).toBe("A");
    expect(offering.get_grade("jdoe")).toBe("A");

    expect(offering.submit_grade(student, "Z")).toBe(
      "Please enter a valid grade",
    );
    expect(offering.submit_grade({}, "A")).toBe("Please enter a valid grade");
  });

  test("givenInstructorStatethenFormatsCorrectly", () => {
    const offering = new CourseOffering(course, "01", "2024", "Fall");

    expect(offering.toString()).toContain("SER 330-01 (Fall 2024)");

    offering.instructor = instructor;
    expect(offering.toString()).toContain("Jane Smith");
  });
});
