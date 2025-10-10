import { useNavigate } from "react-router-dom";
import useTripStore from "../stores/tripStore";
import TripForm from "./TripForm";
import TripList from "../components/TripList";

function AddTripForm() {
  const addTrip = useTripStore((state) => state.addTrip);
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    addTrip(formData);
    // Optional: Navigate to the new trip's detail page
    // navigate(`/trips/${newTripId}`);
  };

  return (
    <div className="flex justify-around items-center mt-44">
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md">
        <h2 className="text-2xl font-bold mb-4">Create New Trip</h2>
        <TripForm onSubmit={handleSubmit} submitText="Create Trip" />
      </div>

      <TripList />
    </div>
  );
}

export default AddTripForm;
