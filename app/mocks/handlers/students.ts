import { http, HttpResponse } from "msw";
import { Student } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const students: Student[] = [
  {
    id: "OM12",
    fname: "Omar",
    lname: "Ibrahim",
    username: "omarninja",
    phone: "+201140769465",
    courses: [
      { id: "SSV512", name: "React Course" },
      { id: "VXS412", name: "Vue Course" },
    ],
    createdAt: "2026-11-20",
    updatedAt: "2026-11-22",
  },
  {
    id: "SA34",
    fname: "Sara",
    lname: "Ahmed",
    username: "sarahdev",
    phone: "+201001234567",
    courses: [],
    createdAt: "2026-11-21",
    updatedAt: "2026-11-21",
  },
];

export const studentsHandlers = [
  http.get(`${BASE_URL}/students`, () => {
    return HttpResponse.json(students);
  }),
];