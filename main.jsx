import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AddTripForm from "./src/Features/Trips/components/AddTripForm.jsx";
import TripList from "./src/Features/Trips/components/tripList.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/trips",
    element: <AddTripForm />,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
