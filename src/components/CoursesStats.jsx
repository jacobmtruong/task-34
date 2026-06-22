function CoursesStats({ courses, favoriteCourseIds, selectedCourseIds }) {
  const beginnerCount = courses.filter(
    (course) => course.level === "Beginner",
  ).length;

  const intermediateCount = courses.filter(
    (course) => course.level === "Intermediate",
  ).length;

  const advancedCount = courses.filter(
    (course) => course.level === "Advanced",
  ).length;

  return (
    <div className="row g-3 mb-4">
      <div className="col-md-4">
        <div className="card bg-dark text-white border-primary">
          <div className="card-body">
            <h6>Tổng khóa học</h6>
            <h3>{courses.length}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card bg-dark text-white border-warning">
          <div className="card-body">
            <h6>Yêu thích</h6>
            <h3>{favoriteCourseIds.length}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card bg-dark text-white border-success">
          <div className="card-body">
            <h6>My Learning List</h6>
            <h3>{selectedCourseIds.length}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card bg-dark text-white">
          <div className="card-body">
            <h6>Beginner</h6>
            <h3>{beginnerCount}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card bg-dark text-white">
          <div className="card-body">
            <h6>Intermediate</h6>
            <h3>{intermediateCount}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card bg-dark text-white">
          <div className="card-body">
            <h6>Advanced</h6>
            <h3>{advancedCount}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoursesStats;
