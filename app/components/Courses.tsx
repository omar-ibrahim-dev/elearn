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
          <>
            <div key={course.id}>
              <p>Course: {course.name}</p>
              <p>description {course.description}</p>
              <p>category {course.category}</p>
              <p>instructor name {course.instructor.name}</p>
              <p>level {course.level}</p>
              <p>language {course.language}</p>
              <p>
                modules:{" "}
                {course.modules.map((m) => {
                  return (
                    <div key={m.id}>
                      <p>Module Title{m.title}</p>
                      <p>Module Title{m.title}</p>
                      Videos:
                      {m.videos.map((v) => {
                        return (
                          <div key={v.id}>
                            <p>video title: {v.title}</p>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </p>
              <p>duration {course.duration}</p>
              <p>students {course.enrolledStudents}</p>
              <p>rating {course.rating} stars</p>
              <p>{course.isPaid && course.price}</p>
            </div>
          </>
        );
      })}
    </>
  );
}
