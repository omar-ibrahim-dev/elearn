"use client";
import { useQuery } from "@tanstack/react-query";
import { getInstructors } from "../services/Instructors/instructors";

export default function Instructors() {
  const { isError, isPending, error, data } = useQuery({
    queryKey: ["instructors"],
    queryFn: getInstructors,
  });
  if (isPending) {
    return <span>Loading...</span>;
  }
  if (isError) {
    return <span>{error.message}</span>;
  }
  return (
    <>
      {data.map((instructor) => {
        return (
          <div key={instructor.id}>
            <p>instructor name: {instructor.name}</p>
            <p>instructor email: {instructor.email}</p>
            <p>instructor bio: {instructor.bio}</p>
            <p>
              Instructor Courses
              {instructor.courses.map((course) => (
                <span key={course.id}>{course.name}</span>
              ))}
            </p>
            <p>created at: {instructor.createdAt}</p>
          </div>
        );
      })}
    </>
  );
}
