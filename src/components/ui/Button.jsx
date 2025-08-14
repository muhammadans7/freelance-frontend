export default function Button({ children, text, onClick, type = "button", variant = "primary", className = "" }) {
  const base = "px-4 py-2 font-medium rounded-lg transition duration-200";
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    secondary: "border border-secondary text-secondary hover:bg-secondary hover:text-white",
    ghost: "text-secondary hover:bg-gray-100"
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children || text}
    </button>
  );
}
