import { Course } from "@/types";

export const courses: Course[] = [
  {
    id: "CR1",
    title: "React.js For Beginners",
    description: "Learn React from scratch.",
    category: "web-development",
    instructorId: "INS001",
    level: "beginner",
    rating: 2,
    language: "Arabic",
    isPaid: true,
    price: 200,
    createdAt: "2026-11-20",
    updatedAt: "2026-11-20",
  },
  {
    id: "CR2",
    title: "JS Bootcamp",
    description: "Learn advanced JS.",
    category: "web-development",
    instructorId: "INS002",
    level: "advanced",
    rating: 3,
    language: "Arabic",
    isPaid: false,
    createdAt: "2026-11-20",
    updatedAt: "2026-11-20",
  },
];
