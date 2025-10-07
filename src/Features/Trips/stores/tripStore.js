import { create } from "zustand";

const useTripStore = create((set) => {
  return {
    trips: [],

    addTrip: (trip) => {
      set((state) => {
        return {
          trips: [...state.trips, { ...trip, id: Date.now() }],
        };
      });
    },

    deleteTrip: (id) => {
      set((state) => {
        return {
          trips: state.trips.filter((eachTrip) => {
            return eachTrip.id != id;
          }),
        };
      });
    },
  };
});

export default useTripStore;
