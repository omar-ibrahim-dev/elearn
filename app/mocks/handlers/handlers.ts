import { studentsHandlers } from "./students";
import { coursesHandlers } from "./courses";
export const handlers = [...studentsHandlers, ...coursesHandlers];
