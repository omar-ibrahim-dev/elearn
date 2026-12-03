import { http, HttpResponse } from "msw";
import { instructors } from "../data/instructors";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const instructorsHandlers = [
  http.get(`${BASE_URL}/instructors`, () => {
    return HttpResponse.json(instructors);
  }),
];
