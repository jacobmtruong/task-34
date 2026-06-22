function FeatureItem({ icon, title, description }) {
  return (
    <div className="feature-item h-100">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default FeatureItem;
