import { http, HttpResponse } from "msw";
import { Student } from "@/types";
// TODO: add avatar data.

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
    ], //each course will have a unique ID
    createdAt: "20-11-2026",
    updatedAt: "22-11-2026",
  },
];

export const handlers = [
  http.get("https://api.example.com/students", () => {
    return HttpResponse.json(students);
  }),
];
