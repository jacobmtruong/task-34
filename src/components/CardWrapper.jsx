function CardWrapper({ title, children }) {
  return (
    <section className="card-wrapper">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="section-heading mb-0">{title}</h2>
      </div>

      {children}
    </section>
  );
}

export default CardWrapper;
