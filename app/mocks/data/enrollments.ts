import { Enrollment } from "@/types";

export const enrollments: Enrollment[] = [
  {
    id: "enr-1",
    studentId: "STU001",
    courseId: "CR1",
    completedVideoIds: ["vid1", "vid2"],
    enrolledAt: "2026-11-25",
  },
  {
    id: "enr-2",
    studentId: "STU001",
    courseId: "CR2",
    completedVideoIds: ["vid1", "vid2"],
    enrolledAt: "2026-11-25",
  },
  {
    id: "enr-3",
    studentId: "STU002",
    courseId: "CR2",
    completedVideoIds: ["vid1", "vid2"],
    enrolledAt: "2026-11-25",
    lastWatchedVideoId: "vid2",
  },
];
