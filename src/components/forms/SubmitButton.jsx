
export default function SubmitButton({ text }) {
  return (
    <button
      type="submit"
      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-all"
    >
      {text}
    </button>
  );
}
