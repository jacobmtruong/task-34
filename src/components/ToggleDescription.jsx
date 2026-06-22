import { useState } from "react";

function ToggleDescription() {
  const [isExpanded, setIsExpanded] = useState(false);

  const shortDescription =
    "DevCamp giúp bạn học lập trình web theo lộ trình thực tế.";

  const fullDescription =
    "DevCamp giúp bạn học lập trình web theo lộ trình thực tế, bắt đầu từ HTML, CSS, JavaScript, Bootstrap, React và các kỹ năng xây dựng giao diện hiện đại. Chương trình tập trung vào thực hành qua từng task nhỏ để bạn hiểu component, props, state và event handling trong React.";

  function handleToggleDescription() {
    setIsExpanded(!isExpanded);
  }

  return (
    <div className="toggle-description mt-3">
      <p className="mb-2">
        {isExpanded === true ? fullDescription : shortDescription}
      </p>

      <button
        className="btn btn-outline-light btn-sm"
        onClick={handleToggleDescription}
      >
        {isExpanded === true ? "Thu gọn" : "Xem thêm"}
      </button>
    </div>
  );
}

export default ToggleDescription;
