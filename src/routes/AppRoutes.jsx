import { createBrowserRouter } from "react-router-dom";
import App from "@src/App";
import BookAppointment from "@src/features/BookAppointmentFeatures/BookAppointment";
import BookingSummary from "@src/features/BookingSummaryFeatures/BookingSummary";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: (
      <div>Oops! Something went wrong. Please try again later.</div>
    ),
  },
  {
    path: "/bookappointment",
    element: <BookAppointment />,
  },
  {
    path: "/bookingsummary",
    element: <BookingSummary />,
  },
]);

export default AppRoutes;
