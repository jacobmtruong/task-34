function Tag({ label, type = "default" }) {
  return <span className={`app-tag app-tag-${type}`}>{label}</span>;
}

export default Tag;
