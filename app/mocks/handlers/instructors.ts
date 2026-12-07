import { http, HttpResponse } from "msw";
import { db, save } from "../db";
import { type Instructor } from "@/types";
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const instructorsHandlers = [
  http.get(`${BASE_URL}/instructors`, () => {
    return HttpResponse.json(db.instructors);
  }),
  http.post(`${BASE_URL}/instructors`, async ({ request }) => {
    const body = (await request.json()) as {
      // what the user will send when creating a new instructor
      name: string;
      email: string;
      bio: string;
    };

    const newInstructor: Instructor = {
      // id, createAt, and updatedAt, are handled by the server.
      id: crypto.randomUUID(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.instructors.push(newInstructor);
    save();
    return HttpResponse.json(newInstructor, { status: 201 });
  }),
];
