export default function CategoryPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm border transition ${active ? "bg-primary text-white border-primary" : "bg-white text-secondary border-gray-300 hover:border-primary"}`}
    >
      {label}
    </button>
  );
}
