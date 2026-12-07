//handlers are the functions that makes MSW intercept the network and send the required response when requested.
import { studentsHandlers } from "./students";
import { coursesHandlers } from "./courses";
import { instructorsHandlers } from "./instructors";
export const handlers = [
  ...studentsHandlers,
  ...coursesHandlers,
  ...instructorsHandlers,
];
