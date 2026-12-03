import { Course } from "@/types";

export const courses: Course[] = [
  {
    id: "CR1",
    name: "React.js For Beginners",
    description: "Learn React from scratch.",
    category: "web-development",
    instructor: {
      id: "INS1",
      name: "Will Smith",
    },
    level: "beginner",
    language: "Arabic",
    duration: 36000,
    enrolledStudents: 2000,
    rating: 4,
    isPaid: true,
    videoUrl:"example.com",
    createdAt: "2026-11-20",
    updatedAt: "2026-11-20",
    modules: [
      {
        id: "MOD1",
        title: "React Fundamentals",
        order: 1,
        videos: [
          {
            id: "VID1",
            title: "Introduction to React",
            videoUrl: "https://example.com/video1",
            duration: 750,
            order: 1,
            isPreview: true,
          },
        ],
      },
    ],
  },
  {
    id: "CR1",
    name: "React.js For Beginners",
    description: "Learn React from scratch.",
    category: "web-development",
    instructor: {
      id: "INS1",
      name: "Will Smith",
    },
    level: "beginner",
    language: "Arabic",
    duration: 36000,
    enrolledStudents: 2000,
    rating: 4,
    isPaid: true,
    videoUrl:"example.com",
    createdAt: "2026-11-20",
    updatedAt: "2026-11-20",
    modules: [
      {
        id: "MOD1",
        title: "React Fundamentals",
        order: 1,
        videos: [
          {
            id: "VID1",
            title: "Introduction to React",
            videoUrl: "https://example.com/video1",
            duration: 750,
            order: 1,
            isPreview: true,
          },
        ],
      },
    ],
  },
];