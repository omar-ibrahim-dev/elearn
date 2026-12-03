import { Student } from "@/types";

export const students: Student[] = [
  {
    id: "STU001",
    fname: "Omar",
    lname: "Ibrahim",
    username: "omaribrahim",
    phone: "+201012345678",
    courses: [
      { id: "CR1", name: "React.js For Beginners" },
      { id: "CR2", name: "Advanced JavaScript" },
    ],
    createdAt: "2026-11-01",
    updatedAt: "2026-12-01",
  },
  {
    id: "STU002",
    fname: "Mary",
    lname: "Ali",
    username: "mariamali",
    phone: "+201098765432",
    courses: [
      { id: "CR3", name: "UI/UX Design Fundamentals" },
    ],
    createdAt: "2026-11-10",
    updatedAt: "2026-11-28",
  },
];