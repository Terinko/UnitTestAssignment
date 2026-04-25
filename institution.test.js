/* eslint-disable no-undef */
import { jest } from "@jest/globals";
import Institution from "./application/institution.js";
import Student from "./application/student.js";
import Instructor from "./application/instructor.js";
import Course from "./application/course.js";
import CourseOffering from "./application/course-offering.js";

describe("Institution Simplified Tests", () => {
  let inst, student, instructor, course, offering;

  beforeEach(() => {
    inst = new Institution("Quinnipiac", "qu.edu");
    student = new Student("Doe", "John", inst, "1/1/2000", "jdoe");

    instructor = new Instructor("Smith", "Jane", inst, "1/1/1980", "jsmith");
    Object.defineProperty(instructor, "courseList", {
      get: () => instructor.course_list,
    });

    course = new Course("SER", "330", "Software Engineering", 3);
    offering = new CourseOffering(course, "01", "2024", "Fall");
    Object.defineProperty(offering, "registered_students", {
      get: () => offering.registeredStudents,
    });

    jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => jest.restoreAllMocks());

  test("givenValidPeoplethenStoresProperlyAndRejectsDuplicates", () => {
    inst.enroll_student(student);
    inst.enroll_student(student);
    expect(inst.studentList["jdoe"]).toBe(student);
    expect(() => inst.enroll_student({})).toThrow();

    inst.hire_instructor(instructor);
    inst.hire_instructor(instructor);
    expect(inst.facultyList["jsmith"]).toBe(instructor);
    expect(() => inst.hire_instructor({})).toThrow();

    inst.listStudents();
    inst.list_instructors();
  });

  test("givenValidCoursesthenStoresProperlyAndHandlesErrors", () => {
    inst.add_course(course);
    expect(inst.add_course(course)).toBe("Course has already been added");
    expect(() => inst.add_course({})).toThrow();

    inst.add_course_offering(offering);
    inst.add_course_offering(offering);
    expect(inst.courseSchedule["Software Engineering"]).toContain(offering);

    const badOffering = new CourseOffering(
      new Course("Fake", "101", "Fake Course", 3),
      "01",
      "2024",
      "Fall",
    );
    expect(inst.add_course_offering(badOffering)).toBe(
      "Please create a course before creating course offering",
    );
    expect(() => inst.add_course_offering({})).toThrow();

    inst.list_course_catalog();
  });

  test("givenScheduledCoursethenUpdatesOfferingAndLogsCorrectly", () => {
    inst.enroll_student(student);
    inst.hire_instructor(instructor);
    inst.add_course(course);
    inst.add_course_offering(offering);

    inst.assign_instructor(
      instructor,
      "Software Engineering",
      "SER",
      "330",
      "01",
      "2024",
      "Fall",
    );
    inst.assign_instructor(
      instructor,
      "Software Engineering",
      "SER",
      "330",
      "01",
      "2024",
      "Fall",
    );
    expect(offering.instructor).toBe(instructor);

    inst.studentList[student] = student;

    inst.register_student_for_course(
      student,
      "Software Engineering",
      "SER",
      "330",
      "01",
      "2024",
      "Fall",
    );
    inst.register_student_for_course(
      student,
      "Software Engineering",
      "SER",
      "330",
      "01",
      "2024",
      "Fall",
    );
    expect(offering.registeredStudents).toContain(student);

    inst.list_registered_students(
      "Software Engineering",
      "SER",
      "330",
      "01",
      "2024",
      "Fall",
    );
    inst.list_course_schedule("2024", "Fall");
    inst.list_course_schedule("2024", "Fall", "SER");
  });

  test("givenCourseAtMaximumCapacitythenStudentIsAddedToWaitlist", () => {
    inst.add_course(course);
    offering.capacity = 1;
    inst.add_course_offering(offering);

    const student2 = new Student("Smith", "Jane", inst, "1/1/2000", "jsmith");
    inst.enroll_student(student);
    inst.enroll_student(student2);

    inst.studentList[student] = student;
    inst.studentList[student2] = student2;

    inst.register_student_for_course(
      student,
      "Software Engineering",
      "SER",
      "330",
      "01",
      "2024",
      "Fall",
    );
    inst.register_student_for_course(
      student2,
      "Software Engineering",
      "SER",
      "330",
      "01",
      "2024",
      "Fall",
    );

    expect(offering.registeredStudents).toContain(student);
    expect(offering.registeredStudents).not.toContain(student2);
    expect(offering.waitlist).toContain(student2); // NEW: Expecting a waitlist array
  });
});
