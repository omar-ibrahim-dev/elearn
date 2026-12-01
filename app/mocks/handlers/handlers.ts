import { studentsHandlers } from "./students";
import { coursesHandlers } from "./courses";
import { instructorsHandlers } from "./instructors";
export const handlers = [
  ...studentsHandlers,
  ...coursesHandlers,
  ...instructorsHandlers,
];
