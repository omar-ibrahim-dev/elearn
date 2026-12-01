import { http, HttpResponse } from "msw";
import { Instructor } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const instructors: Instructor[] = [
  {
    id: "OM12",
    name: "Omar",
    email: "omarfarag8972@gmail.com",
    bio: "Software Engineer at Stripe",
    courses: [
      { id: "SSV512", name: "React Course" },
      { id: "VXS412", name: "Vue Course" },
    ],
    createdAt: "2026-11-20",
    updatedAt: "2026-11-22",
  },
];

export const instructorsHandlers = [
  http.get(`${BASE_URL}/instructors`, () => {
    return HttpResponse.json(instructors);
  }),
];
