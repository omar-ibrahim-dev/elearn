import { Instructor } from "@/types";

export const instructors: Instructor[] = [
  {
    id: "INS001",
    name: "Ahmed Hassan",
    email: "ahmed@example.com",
    bio: "Frontend developer passionate about teaching React and modern web development.",
    courses: [
      { id: "CR1", name: "React.js For Beginners" },
      { id: "CR2", name: "Advanced JavaScript" },
    ],
    createdAt: "2026-10-15",
    updatedAt: "2026-11-20",
  },
  {
    id: "INS002",
    name: "Sarah Mohamed",
    email: "sarah@example.com",
    bio: "UI/UX designer and instructor helping students build better digital experiences.",
    courses: [
      { id: "CR3", name: "UI/UX Design Fundamentals" },
    ],
    createdAt: "2026-10-20",
    updatedAt: "2026-11-25",
  },
];