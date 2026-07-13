export default function Button({
  children,
  onClick,
  type = "button",
  className = "",
  secondary = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
        secondary
          ? "border border-sky-500 text-sky-400 hover:bg-sky-500 hover:text-white"
          : "bg-sky-600 hover:bg-sky-700 text-white"
      } ${className}`}
    >
      {children}
    </button>
  );
}
