import { useState } from "react";

function LearningPlanBoard() {
  const [learningItems, setLearningItems] = useState([
    {
      id: 1,
      title: "Học React State",
      status: "today",
    },
    {
      id: 2,
      title: "Làm bài tập Props",
      status: "today",
    },
    {
      id: 3,
      title: "Học useEffect",
      status: "week",
    },
    {
      id: 4,
      title: "Đọc React Docs",
      status: "week",
    },
    {
      id: 5,
      title: "Học Redux",
      status: "backlog",
    },
  ]);

  function handleMoveItem(id, newStatus) {
    setLearningItems(
      learningItems.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item,
      ),
    );
  }

  const todayItems = learningItems.filter((item) => item.status === "today");

  const weekItems = learningItems.filter((item) => item.status === "week");

  const backlogItems = learningItems.filter(
    (item) => item.status === "backlog",
  );

  return (
    <div className="row g-4">
      {/* TODAY */}
      <div className="col-md-4">
        <div className="card h-100 border-primary">
          <div className="card-header bg-primary text-white">Today</div>

          <div className="card-body">
            {todayItems.map((item) => (
              <div key={item.id} className="card mb-3 shadow-sm">
                <div className="card-body">
                  <h6>{item.title}</h6>

                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleMoveItem(item.id, "week")}
                  >
                    Move to This Week
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* THIS WEEK */}
      <div className="col-md-4">
        <div className="card h-100 border-warning">
          <div className="card-header bg-warning">This Week</div>

          <div className="card-body">
            {weekItems.map((item) => (
              <div key={item.id} className="card mb-3 shadow-sm">
                <div className="card-body">
                  <h6>{item.title}</h6>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => handleMoveItem(item.id, "today")}
                    >
                      Today
                    </button>

                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => handleMoveItem(item.id, "backlog")}
                    >
                      Backlog
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BACKLOG */}
      <div className="col-md-4">
        <div className="card h-100 border-secondary">
          <div className="card-header bg-secondary text-white">Backlog</div>

          <div className="card-body">
            {backlogItems.map((item) => (
              <div key={item.id} className="card mb-3 shadow-sm">
                <div className="card-body">
                  <h6>{item.title}</h6>

                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleMoveItem(item.id, "week")}
                  >
                    Move to This Week
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearningPlanBoard;
