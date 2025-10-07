import useTripStore from "../stores/tripStore";
const TripList = () => {
  const trips = useTripStore((state) => state.trips);
  const deleteTrip = useTripStore((state) => state.deleteTrip);

  if (trips.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-xl">No trips yet. Create your first adventure!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 mt-6">
      {trips.map((trip) => (
        <div key={trip.id} className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{trip.title}</h3>
              <p className="text-gray-600 mt-1">📍 {trip.destination}</p>
              <p className="text-sm text-gray-500 mt-2">
                {trip.startDate} → {trip.endDate}
              </p>
            </div>
            <button
              onClick={() => deleteTrip(trip.id)}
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
