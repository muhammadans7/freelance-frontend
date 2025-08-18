import { useParams } from "react-router-dom"
import GigForm from "../../components/gigs/GigForm"

export default function EditGig() {
  const { id } = useParams()

  const handleUpdate = (data) => {
    console.log("Gig updated:", id, data)
  }

  return (
    <div className="py-10 px-4">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Edit Gig</h2>
      <GigForm
        initialData={{ title: "Sample Gig", description: "Edit description here", price: 100 }}
        onSubmit={handleUpdate}
      />
    </div>
  )
}
