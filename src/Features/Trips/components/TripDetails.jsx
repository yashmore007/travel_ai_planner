import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import useTripStore from "../stores/tripStore";

const TripDetails = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const trips = useTripStore((state) => state.trips);
  const deleteTrip = useTripStore((state) => state.deleteTrip);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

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

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return days;
  };

  const handleDelete = () => {
    deleteTrip(trip.id);
    navigate("/trips");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back button */}
      <button
        onClick={() => navigate("/trips")}
        className="text-blue-600 hover:text-blue-800 mb-6 flex items-center gap-2"
      >
        ← Back to trips
      </button>

      {/* Trip details card */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{trip.title}</h1>
            <p className="text-xl text-gray-600 mt-2">📍 {trip.destination}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/trips/${trip.id}/edit`)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Edit Trip
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Start Date</p>
            <p className="text-lg font-semibold text-gray-900">
              {trip.startDate}
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">End Date</p>
            <p className="text-lg font-semibold text-gray-900">
              {trip.endDate}
            </p>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-500">Trip Duration</p>
          <p className="text-2xl font-bold text-blue-600">
            {calculateDuration(trip.startDate, trip.endDate)} days
          </p>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Delete Trip?
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "{trip.title}"? This action cannot
              be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripDetails;
