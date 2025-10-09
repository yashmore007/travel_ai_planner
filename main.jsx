import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AddTripForm from "./src/Features/Trips/components/AddTripForm.jsx";
import TripDetails from "./src/Features/Trips/components/TripDetails.jsx";
import EditTripPage from "./src/Features/Trips/components/EditTripPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/trips",
    element: <AddTripForm />,
  },

  {
    path: "/trips/:tripId",
    element: <TripDetails />,
  },
  {
    path: "/trips/:tripId/edit",
    element: <EditTripPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
