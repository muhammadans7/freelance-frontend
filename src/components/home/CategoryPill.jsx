export default function CategoryPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-xl text-sm font-medium border-2 transition-all duration-300 transform hover:scale-105 ${
        active
          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-lg"
          : "bg-white/80 backdrop-blur-sm text-gray-700 border-gray-200 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 shadow-sm"
      }`}
    >
      {label}
    </button>
  );
}
