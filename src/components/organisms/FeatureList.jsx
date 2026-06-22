import FeatureItem from "../molecules/FeatureItem";

const features = [
  {
    id: 1,
    icon: "⚛️",
    title: "Component",
    description: "Chia giao diện thành nhiều phần nhỏ dễ quản lý.",
  },
  {
    id: 2,
    icon: "🔁",
    title: "Props",
    description: "Truyền dữ liệu từ component cha xuống component con.",
  },
  {
    id: 3,
    icon: "🎨",
    title: "Atomic Design",
    description: "Tổ chức component theo atoms, molecules và organisms.",
  },
];

function FeatureList() {
  return (
    <div className="row g-4">
      {features.map((feature) => (
        <div className="col-md-4" key={feature.id}>
          <FeatureItem
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        </div>
      ))}
    </div>
  );
}

export default FeatureList;
