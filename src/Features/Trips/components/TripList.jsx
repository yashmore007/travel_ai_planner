import useTripStore from "../stores/tripStore";
import { useNavigate } from "react-router-dom";

const TripList = () => {
  const trips = useTripStore((state) => state.trips);
  const deleteTrip = useTripStore((state) => state.deleteTrip);
  const navigate = useNavigate();

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return days;
  };

  if (trips.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
          />
        </svg>
        <p className="mt-4 text-xl text-gray-600 font-medium">No trips yet</p>
        <p className="mt-2 text-gray-500">Create your first adventure! ✈️</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 mt-6 bg-white p-6 rounded-lg shadow-md hover:shadow-lg h-96 transition-all cursor-pointer overflow-auto">
      {trips.map((trip) => (
        <div
          onClick={() => {
            navigate(`/trips/${trip.id}`);
          }}
          key={trip.id}
          className="bg-white p-6 rounded-lg shadow-md"
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{trip.title}</h3>
              <p className="text-gray-600 mt-1">📍 {trip.destination}</p>
              <p className="text-sm text-gray-500 mt-2">
                {trip.startDate} → {trip.endDate}
                <span className="ml-2 text-blue-600 font-medium">
                  ({calculateDuration(trip.startDate, trip.endDate)} days)
                </span>
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteTrip(trip.id);
              }}
              className="text-red-600 hover:text-red-800 font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TripList;
