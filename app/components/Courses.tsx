"use client";
import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../services/Courses/courses";

export default function Courses() {
  const { isError, isPending, error, data } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });
  if (isPending) {
    return <span>Loading...</span>;
  }
  if (isError) {
    return <span>{error.message}</span>;
  }

  return (
    <>
      {data.map((course) => {
        return (
          <div key={course.id}>
            <p>Course: {course.title}</p>
            <p>description: {course.description}</p>
            <p>category: {course.category}</p>
            <p>instructor: {course.instructor.name}</p>
            <p>level: {course.level}</p>
            <p>language: {course.language}</p>
            <p>{course.isPaid && `Price: ${course.price}`}</p>
          </div>
        );
      })}
    </>
  );
}
