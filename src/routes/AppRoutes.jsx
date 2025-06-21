import { createBrowserRouter } from "react-router-dom";
import App from "@src/App";
import BookAppointment from "@src/features/BookAppointmentFeatures/BookAppointment";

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
]);

export default AppRoutes;
