import { useState } from "react"

export default function GigForm({ initialData = {}, onSubmit }) {
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    price: initialData.price || ""
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto flex flex-col gap-4"
    >
      <input
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Gig Title"
        className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Gig Description"
        rows={4}
        className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
      />
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
      >
        Save
      </button>
    </form>
  )
}
