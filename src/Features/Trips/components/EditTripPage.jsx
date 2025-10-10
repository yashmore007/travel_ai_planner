import { useParams, useNavigate } from "react-router-dom";
import useTripStore from "../stores/tripStore";
import TripForm from "../components/TripForm";

function EditTripPage() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const trips = useTripStore((state) => state.trips);
  const updateTrip = useTripStore((state) => state.updateTrip);

  const trip = trips.find((t) => t.id === parseInt(tripId));

  if (!trip) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900">Trip not found</h2>
          <button
            onClick={() => navigate("/trips")}
            className="mt-4 text-blue-600 hover:text-blue-800"
          >
            ← Back to trips
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (formData) => {
    updateTrip(trip.id, formData);
    navigate(`/trips/${trip.id}`);
  };

  const handleCancel = () => {
    navigate(`/trips/${trip.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(`/trips/${trip.id}`)}
        className="text-blue-600 hover:text-blue-800 mb-6 flex items-center gap-2"
      >
        ← Back to trip
      </button>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6">Edit Trip</h2>
        <TripForm
          initialData={trip}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          submitText="Save Changes"
        />
      </div>
    </div>
  );
}

export default EditTripPage;
