import { http, HttpResponse } from "msw";
import { Course, CourseCategory, CourseLevel, Id } from "@/types";

import { db, save } from "../db";
import { toCourseCard, toCourseDetail } from "../helpers/courses";
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const coursesHandlers = [
  http.get(`${BASE_URL}/courses`, () => {
    //returns all courses, so no need for a specific course with its modules and videos
    return HttpResponse.json(db.courses.map(toCourseCard));
  }),
  http.get(`${BASE_URL}/courses/:id`, ({ params }) => {
    const course = db.courses.find((item) => item.id === params.id);
    if (!course) {
      return HttpResponse.json(
        { message: "Course not found" },
        { status: 404 },
      );
    }
    return HttpResponse.json(toCourseDetail(course));
  }),
  http.post(`${BASE_URL}/courses`, async ({ request }) => {
    const body = (await request.json()) as {
      title: string;
      description?: string;
      category: CourseCategory;
      instructorId: Id;
      level: CourseLevel;
      rating: number;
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
    db.courses.push(newCourse);
    save();
    return HttpResponse.json(newCourse, { status: 201 });
  }),
];
