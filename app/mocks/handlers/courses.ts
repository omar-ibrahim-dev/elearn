import { http, HttpResponse } from "msw";
import { courses } from "../data/courses";
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const coursesHandlers = [
  http.get(`${BASE_URL}/courses`, () => {
    return HttpResponse.json(courses);
  }),

  http.get(`${BASE_URL}/courses/:id`, ({ params }) => {
    const course = courses.find((item) => item.id === params.id);

    if (!course) {
      return HttpResponse.json(
        { message: "Course not found" },
        { status: 404 },
      );
    }

    return HttpResponse.json(course);
  }),
];
