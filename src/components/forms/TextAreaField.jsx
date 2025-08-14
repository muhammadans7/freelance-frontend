
export default function TextAreaField({ label, value, onChange, required }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-medium text-green-700">{label}</label>
      <textarea
        value={value}
        onChange={onChange}
        required={required}
        rows={4}
        className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
      />
    </div>
  );
}
