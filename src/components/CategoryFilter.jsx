function CategoryFilter({ selectedCategory, onChangeCategory }) {
  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <h5 className="mb-3">Lọc theo danh mục</h5>

        <select
          className="form-select"
          value={selectedCategory}
          onChange={(event) => onChangeCategory(event.target.value)}
        >
          <option value="all">All</option>
          <option value="economy">Economy</option>
          <option value="programming">Programming</option>
          <option value="mentality">Mentality</option>
        </select>
      </div>
    </div>
  );
}

export default CategoryFilter;
