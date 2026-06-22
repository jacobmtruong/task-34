function CourseTabs({ activeTab, onChangeTab }) {
  return (
    <div className="mb-4">
      <div className="btn-group">
        <button
          className={`btn ${
            activeTab === "all" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => onChangeTab("all")}
        >
          All
        </button>

        <button
          className={`btn ${
            activeTab === "featured" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => onChangeTab("featured")}
        >
          Featured
        </button>

        <button
          className={`btn ${
            activeTab === "beginner" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => onChangeTab("beginner")}
        >
          For Beginners
        </button>
      </div>
    </div>
  );
}

export default CourseTabs;
