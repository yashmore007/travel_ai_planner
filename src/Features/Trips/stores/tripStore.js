import { create } from "zustand";

const keyToLocalStorage = "trips";

const loadTripsFromLocalStorage = () => {
  try {
    const savedTrips = localStorage.getItem(keyToLocalStorage);
    return savedTrips ? JSON.parse(savedTrips) : [];
  } catch (error) {
    console.error("Falied to load from local storage", error);
    return [];
  }
};

const saveToLocalStorage = (trips) => {
  try {
    localStorage.setItem(keyToLocalStorage, JSON.stringify(trips));
  } catch (error) {
    console.error("Error saving to local storage", error);
  }
};

const useTripStore = create((set) => {
  return {
    trips: loadTripsFromLocalStorage(),

    addTrip: (trip) => {
      set((state) => {
        const newTrips = [...state.trips, { ...trip, id: Date.now() }];

        saveToLocalStorage(newTrips);
        return {
          trips: newTrips,
        };
      });
    },
    updateTrip: (id, updatedData) => {
      set((state) => {
        const newTrips = state.trips.map((trip) =>
          trip.id === id ? { ...trip, ...updatedData } : trip
        );
        saveToLocalStorage(newTrips);
        return { trips: newTrips };
      });
    },

    deleteTrip: (id) => {
      set((state) => {
        const updatedTrips = state.trips.filter((eachTrip) => {
          return eachTrip.id !== id;
        });
        saveToLocalStorage(updatedTrips);
        return {
          trips: updatedTrips,
        };
      });
    },
  };
});

export default useTripStore;
