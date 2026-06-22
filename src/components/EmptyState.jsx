function EmptyState() {
  return (
    <div className="state-card text-center">
      <h3>Không có khóa học</h3>
      <p>Hiện tại chưa có khóa học nào. Vui lòng quay lại sau.</p>
      <button className="app-btn app-btn-secondary app-btn-medium">Tải lại</button>
    </div>
  );
}

export default EmptyState;
