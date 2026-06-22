import Tag from "../atoms/Tag";
import Button from "../atoms/Button";

function CourseCard({
  course,
  onEnroll,
  isSelected,
  onToggleSelect,
  isFavorite,
  onToggleFavorite,
}) {
  function handleDetailClick(event) {
    event.preventDefault();
    event.stopPropagation();

    console.log("View detail:", course.id);
  }

  function handleEnrollClick(event) {
    event.stopPropagation();

    onEnroll(course.id);
  }

  function handleFavoriteClick(event) {
    event.stopPropagation();

    onToggleFavorite(course.id);
  }

  return (
    <div
      className={
        isSelected
          ? "course-card card h-100 shadow-sm border-primary selected"
          : "course-card card h-100 shadow-sm border-0"
      }
      onClick={() => onToggleSelect(course.id)}
      role="button"
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <h3 className="card-title">{course.title}</h3>

          <button
            className={
              isFavorite ? "favorite-btn favorite-btn-active" : "favorite-btn"
            }
            onClick={handleFavoriteClick}
            type="button"
          >
            {isFavorite ? "★" : "☆"}
          </button>
        </div>

        {course.isFeatured === true && (
          <Tag label="Khóa nổi bật" type="success" />
        )}

        <p>Giảng viên: {course.teacher}</p>
        <p>Thời lượng: {course.duration}</p>
        <p>Trình độ: {course.level}</p>

        {course.level === "Beginner" && (
          <p className="text-success">Phù hợp cho người mới bắt đầu</p>
        )}

        <div className="d-flex gap-2 mt-3">
          <Button
            label="Đăng ký"
            variant="primary"
            size="small"
            onClick={handleEnrollClick}
          />

          <a
            href="#"
            className="btn btn-outline-secondary btn-sm"
            onClick={handleDetailClick}
          >
            Xem chi tiết
          </a>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
