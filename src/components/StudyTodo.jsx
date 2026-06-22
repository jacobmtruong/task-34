import { useState } from "react";

function StudyTodo() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Ôn lại props và children",
      done: false,
    },
    {
      id: 2,
      text: "Thực hành useState",
      done: true,
    },
  ]);

  function handleSubmit(event) {
    event.preventDefault();

    if (inputValue.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: inputValue,
      done: false,
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  }

  function handleToggleTask(taskId) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          done: !task.done,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  function handleDeleteTask(taskId) {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);

    setTasks(updatedTasks);
  }

  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <h3 className="mb-3">Study Todo</h3>

        <form className="d-flex gap-2 mb-3" onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control"
            placeholder="Nhập việc cần học..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />

          <button className="btn btn-primary" type="submit">
            Thêm việc học
          </button>
        </form>

        {tasks.length === 0 ? (
          <p className="text-muted mb-0">Chưa có việc học nào.</p>
        ) : (
          <ul className="list-group">
            {tasks.map((task) => (
              <li
                className="list-group-item d-flex justify-content-between align-items-center"
                key={task.id}
              >
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={task.done}
                    onChange={() => handleToggleTask(task.id)}
                    id={`task-${task.id}`}
                  />

                  <label
                    className={
                      task.done
                        ? "form-check-label text-decoration-line-through text-muted"
                        : "form-check-label"
                    }
                    htmlFor={`task-${task.id}`}
                  >
                    {task.text}
                  </label>
                </div>

                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  Xóa
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default StudyTodo;
