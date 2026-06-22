function SelectedCoursesSummary({ selectedCourses }) {
  return (
    <div className="alert alert-success mb-4">
      <h5>Khóa học đã chọn: {selectedCourses.length}</h5>

      {selectedCourses.length === 0 ? (
        <p className="mb-0">Chưa chọn khóa học nào</p>
      ) : (
        <ul className="mb-0">
          {selectedCourses.map((course) => (
            <li key={course.id}>{course.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SelectedCoursesSummary;
