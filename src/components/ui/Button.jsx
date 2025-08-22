export default function Button({
  children,
  text,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}) {
  const base =
    "px-4 py-2 font-medium rounded-lg transition duration-200 inline-flex items-center justify-center";
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    secondary:
      "border border-secondary text-secondary hover:bg-secondary hover:text-white",
    ghost: "text-secondary hover:bg-gray-100",
  };
  const disabledClass = disabled
    ? "opacity-50 cursor-not-allowed pointer-events-none"
    : "";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${disabledClass} ${className}`}
    >
      {children || text}
    </button>
  );
}
