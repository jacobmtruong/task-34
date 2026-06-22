import CourseCard from "../molecules/CourseCard";
import EmptyState from "../EmptyState";
import ErrorState from "../ErrorState";

function CourseList({
  courses,
  selectedCourseIds,
  onToggleSelect,
  favoriteCourseIds,
  onToggleFavorite,
}) {
  const hasError = false;

  function handleEnroll(courseId) {
    console.log("Enroll course:", courseId);
  }

  if (hasError === true) {
    return <ErrorState />;
  }

  if (courses.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="row g-4">
      {courses.map((course) => (
        <div className="col-md-6 col-lg-4" key={course.id}>
          <CourseCard
            course={course}
            onEnroll={handleEnroll}
            isSelected={selectedCourseIds.includes(course.id)}
            onToggleSelect={onToggleSelect}
            isFavorite={favoriteCourseIds.includes(course.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </div>
      ))}
    </div>
  );
}

export default CourseList;
