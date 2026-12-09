import {
  CourseWithInstructor,
  Course,
  Id,
  Video,
  ModuleWithVideos,
  CourseDetail,
} from "@/types";
import { db } from "../db";
//Joining course with its instructor
export function toCourseCard(course: Course): CourseWithInstructor {
  //looking if there is an instructor matching with the id in the courses data "instructorId"
  const instructor = db.instructors.find((i) => i.id === course.instructorId);
  if (!instructor) {
    throw new Error(
      `Instructor ${course.instructorId} not found for course ${course.id}`,
    );
  }
  //the course thumbnail will be the image of the first video in the course.
  const firstVideo = getCourseVideos(course.id)[0];
  return {
    ...course,
    instructor: { id: instructor.id, name: instructor.name },
    thumbnail: firstVideo ? thumbnailUrl(firstVideo.youtubeId) : null,
  };
}

export function getCourseModules(courseId: Id): ModuleWithVideos[] {
  return db.modules
    .filter((m) => m.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .map((m) => ({
      ...m,
      videos: db.videos
        .filter((v) => v.moduleId === m.id)
        .sort((a, b) => a.order - b.order),
    }));
}
// connecting the courses with modules and modules with videos
export function getCourseVideos(courseId: Id): Video[] {
  return db.modules
    .filter((m) => m.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .flatMap((m) =>
      db.videos
        .filter((v) => v.moduleId === m.id)
        .sort((a, b) => a.order - b.order),
    );
}

function thumbnailUrl(youtubeId: string) {
  return `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`;
}

export function toCourseDetail(course: Course): CourseDetail {
  const videos = getCourseVideos(course.id);
  return {
    ...toCourseCard(course),
    modules: getCourseModules(course.id),
    totalDuration: db.videos.reduce((total, v) => total + v.duration, 0), // duration in seconds
    lessonCount: videos.length,
  };
}
