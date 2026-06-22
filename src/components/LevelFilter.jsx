function LevelFilter({ selectedLevel, onChangeLevel }) {
  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  return (
    <div className="mb-4">
      <h5 className="mb-3">Lọc theo trình độ</h5>

      <div className="btn-group">
        {levels.map((level) => (
          <button
            key={level}
            className={
              selectedLevel === level
                ? "btn btn-primary"
                : "btn btn-outline-primary"
            }
            onClick={() => onChangeLevel(level)}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
}

export default LevelFilter;
