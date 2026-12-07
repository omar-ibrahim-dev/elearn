import { http, HttpResponse } from "msw";
import {
  Course,
  CourseCategory,
  CourseLevel,
  CourseWithInstructor,
  Id,
} from "@/types";
import { db, save } from "../db";
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
//Joining course with its instructor
function withInstructor(course: Course): CourseWithInstructor {
  //looking if there is an instructor matching with the id in the courses data "instructorId"
  const instructor = db.instructors.find((i) => i.id === course.instructorId);
  if (!instructor) {
    throw new Error(
      `Instructor ${course.instructorId} not found for course ${course.id}`,
    );
  }
  return {
    ...course,
    instructor: { id: instructor.id, name: instructor.name },
  };
}

export const coursesHandlers = [
  http.get(`${BASE_URL}/courses`, () => {
    return HttpResponse.json(db.courses.map(withInstructor));
  }),

  http.get(`${BASE_URL}/courses/:id`, ({ params }) => {
    const course = db.courses.find((item) => item.id === params.id);
    if (!course) {
      return HttpResponse.json(
        { message: "Course not found" },
        { status: 404 },
      );
    }
    return HttpResponse.json(withInstructor(course));
  }),

  http.post(`${BASE_URL}/courses`, async ({ request }) => {
    const body = (await request.json()) as {
      title: string;
      description?: string;
      category: CourseCategory;
      instructorId: Id;
      level: CourseLevel;
      language: string;
      isPaid: boolean;
      price?: number;
    };

    const instructor = db.instructors.find((i) => i.id === body.instructorId);

    if (!instructor) {
      return HttpResponse.json(
        { message: "No instructor with this id exists" },
        { status: 400 },
      );
    }
    const newCourse: Course = {
      ...body,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    save();
    return HttpResponse.json(newCourse, { status: 201 });
  }),
];
