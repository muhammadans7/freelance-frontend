import GigForm from "../../components/gigs/GigForm"

export default function AddGig() {
  const handleAdd = (data) => {
    console.log("Gig added:", data)
  }

  return (
    <div className="py-10 px-4">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Add New Gig</h2>
      <GigForm onSubmit={handleAdd} />
    </div>
  )
}
