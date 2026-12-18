export default function TabButton({
  className = 'tab-button',
  isSelected,
  onClick,
  children,
  label,
}) {
  return (
    <button
      type="button"
      className={`${className} ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      {children || label}
    </button>
  );
}
