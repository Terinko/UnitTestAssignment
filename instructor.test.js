/* eslint-disable no-undef */
import Instructor from "./application/instructor.js";

describe("Instructor Simplified Tests", () => {
  let instructor;

  const mockSchool = { name: "Quinnipiac University", domain: "qu.edu" };

  beforeEach(() => {
    instructor = new Instructor(
      "Smith",
      "Jane",
      mockSchool,
      "1/1/1980",
      "jsmith",
    );

    instructor.course_list = [
      { year: 2023, quarter: 1, toString: () => "Fall 2023 Course" },
      { year: 2024, quarter: 1, toString: () => "Fall 2024 Course" },
      { year: 2024, quarter: 2, toString: () => "Spring 2024 Course" },
    ];
  });

  test("givenValidDetailsthenSetsPropertiesAndFormatsString", () => {
    expect(instructor.firstName).toBe("Jane");
    expect(instructor.lastName).toBe("Smith");
    expect(instructor.affiliation).toBe("instructor");
    expect(instructor.course_list).toHaveLength(3);

    const outputString = instructor.toString();
    expect(outputString).toContain("Jane Smith");
    expect(outputString).toContain("Quinnipiac University");
    expect(outputString).toContain("jsmith");
  });

  test("givenCourseListthenReturnsCorrectSortedArrays", () => {
    const bothFilter = instructor.list_courses(2024, 1);
    expect(bothFilter).toHaveLength(1);
    expect(bothFilter[0]).toBe("Fall 2024 Course");

    const yearFilter = instructor.list_courses(2024, null);
    expect(yearFilter).toHaveLength(2);
    expect(yearFilter).toContain("Fall 2024 Course");
    expect(yearFilter).toContain("Spring 2024 Course");

    const quarterFilter = instructor.list_courses(null, 1);
    expect(quarterFilter).toHaveLength(2);
    expect(quarterFilter).toContain("Fall 2023 Course");
    expect(quarterFilter).toContain("Fall 2024 Course");

    const noFilter = instructor.list_courses();
    expect(noFilter).toHaveLength(3);
  });
});
