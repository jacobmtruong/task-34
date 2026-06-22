function LayoutSection({ title, subtitle, children }) {
  return (
    <section className="layout-section">
      <div className="text-center mb-4">
        <h2 className="section-heading">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>
      </div>

      {children}
    </section>
  );
}

export default LayoutSection;
