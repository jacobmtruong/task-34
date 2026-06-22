function CourseFilterBar({
  searchText,
  onSearchChange,
  selectedLevel,
  onLevelChange,
}) {
  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <h3 className="mb-3">Tìm khóa học phù hợp</h3>

        <div className="row g-3">
          <div className="col-md-8">
            <input
              type="text"
              className="form-control"
              placeholder="Tìm theo tên khóa học..."
              value={searchText}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={selectedLevel}
              onChange={(event) => onLevelChange(event.target.value)}
            >
              <option value="All">All</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseFilterBar;
