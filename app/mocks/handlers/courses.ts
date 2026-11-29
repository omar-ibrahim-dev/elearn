import { http, HttpResponse } from "msw";
import { Course } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const courses: Course[] = [
  {
    name: "React.js For Beginners",
    id: "CR1",
    videoUrl: "https://youtu.be/embed/PmZdQ4MiqwQ",
    description: "React Course for beginners",
    category: "web-development",
    instructor: "Osama El Zero",
    level: "beginner",
    language: "Arabic",
    lessons: [
      {
        id: "LS!",
        title: "What is React",
        description: "Learning what is React",
        videoUrl: "https://youtu.be/embed/PmZdQ4MiqwQ",
        order: 1,
      },
    ],
    duration: "10 hours",
    enrolledStudents:2000,
    rating: 4,
    isPaid: true,
    createdAt: "2026-11-20",
    updatedAt: "2026-11-20",
    sections: ["1st section", "2nd section"]
  },
];

export const coursesHandlers = [
  http.get(`${BASE_URL}/courses`, () => {
    return HttpResponse.json(courses);
  }),
];
