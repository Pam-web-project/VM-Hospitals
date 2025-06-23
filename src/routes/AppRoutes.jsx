import { createBrowserRouter } from "react-router-dom";
import MainLayout from "@src/layout/MainLayout";
import ErrorPage from "@src/pages/ErrorPage/ErrorPage";
import BookingSummaryPage from "@src/pages/BookingSummaryPage/BookingSummaryPage";
import AppointmentPage from "@src/pages/AppointmentPage/AppointmentPage";
import HomePage from "@src/pages/HomePage/HomePage";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "bookingappointment", element: <AppointmentPage /> },
      { path: "bookingsummary", element: <BookingSummaryPage /> },
    ],
  },
]);

export default AppRoutes;
