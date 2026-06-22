function Button({ label, variant = "primary", size = "medium", onClick }) {
  return (
    <button
      className={`app-btn app-btn-${variant} app-btn-${size}`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

export default Button;
