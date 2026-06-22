function SearchBox({ value, onChange }) {
  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <h5 className="mb-3">Tìm kiếm khóa học</h5>

        <input
          type="text"
          className="form-control"
          placeholder="Tìm kiếm khóa học..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
}

export default SearchBox;
