import { http, HttpResponse } from "msw";
import { students } from "../data/students";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const studentsHandlers = [
  http.get(`${BASE_URL}/students`, () => {
    return HttpResponse.json(students);
  }),
];