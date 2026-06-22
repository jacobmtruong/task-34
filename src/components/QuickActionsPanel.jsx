import { useState } from "react";

function QuickActionsPanel() {
  const [message, setMessage] = useState("");

  return (
    <div className="quick-actions-panel card border-0 shadow-sm mb-4">
      <div className="card-body">
        <h3 className="mb-3">Bạn đang ở trình độ nào?</h3>

        <div className="d-flex flex-wrap gap-2">
          <button
            className="btn btn-outline-primary"
            onClick={() =>
              setMessage("Bạn nên bắt đầu với khóa ReactJS cơ bản.")
            }
          >
            Tôi là người mới học
          </button>

          <button
            className="btn btn-outline-success"
            onClick={() =>
              setMessage("Bạn có thể học JavaScript nâng cao hoặc ReactJS.")
            }
          >
            Tôi đã biết JS cơ bản
          </button>

          <button
            className="btn btn-outline-warning"
            onClick={() =>
              setMessage("Bạn nên thử NodeJS Backend hoặc project thực tế.")
            }
          >
            Tôi muốn học nâng cao
          </button>
        </div>

        {message !== "" && (
          <div className="alert alert-info mt-3 mb-0">{message}</div>
        )}
      </div>
    </div>
  );
}

export default QuickActionsPanel;
