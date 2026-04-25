/* eslint-disable no-undef */
import { jest } from "@jest/globals";
import Student from "./application/student.js";

describe("Student Tests", () => {
  let student;

  const mockSchool = { name: "Quinnipiac University", domain: "qu.edu" };

  beforeEach(() => {
    student = new Student("Doe", "John", mockSchool, "1/1/2000", "jdoe");

    Object.defineProperty(student, "username", { get: () => student.userName });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("givenValidDetailsthenSetsPropertiesAndFormatsString", () => {
    expect(student.firstName).toBe("John");
    expect(student.lastName).toBe("Doe");
    expect(student.affiliation).toBe("student");
    expect(student.userName).toBe("jdoe");
    expect(student.courseList).toEqual([]);
    expect(student.transcript).toEqual({});

    const output = student.toString();
    expect(output).toContain("John Doe");
    expect(output).toContain("Quinnipiac University");
    expect(output).toContain("jdoe");
    expect(output).toContain("GPA: 0");
    expect(output).toContain("Credits: 0");
  });

  test("givenCourseListthenReturnsTotalCredits", () => {
    student.courseList = [
      { course: { credits: 3 } },
      { course: { credits: 4 } },
    ];

    expect(student.credits).toBe(7);
  });

  test("givenGradesInCourseListthenReturnsCorrectAverage", () => {
    student.courseList = [
      { grades: { jdoe: "A" }, get_grade: () => "A", course: { credits: 3 } }, // 4.0 * 3 = 12
      { grades: { jdoe: "C" }, get_grade: () => "C", course: { credits: 3 } }, // 2.0 * 3 = 6
      { grades: {}, course: { credits: 4 } }, // No grade submitted yet (should be skipped)
    ];

    const currentGpa = student.gpa;

    expect(currentGpa).toBe(3.0);
  });

  test("givenTranscriptObjectsthenSortsByYearAndQuarter", () => {
    jest.spyOn(Object, "keys").mockReturnValue([
      { year: 2024, quarter: 1 },
      { year: 2023, quarter: 4 },
      { year: 2024, quarter: 2 },
    ]);

    const sorted = student.list_courses();

    jest.restoreAllMocks();

    expect(sorted[0].year).toBe(2024);
    expect(sorted[0].quarter).toBe(2);

    expect(sorted[1].year).toBe(2024);
    expect(sorted[1].quarter).toBe(1);

    expect(sorted[2].year).toBe(2023);
    expect(sorted[2].quarter).toBe(4);
  });
});
