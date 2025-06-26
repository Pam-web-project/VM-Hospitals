import { createBrowserRouter } from "react-router-dom";
import MainLayout from "@src/layout/MainLayout";
import ErrorPage from "@src/pages/ErrorPage/ErrorPage";
import BookingSummaryPage from "@src/pages/BookingSummaryPage/BookingSummaryPage";
import AppointmentPage from "@src/pages/AppointmentPage/AppointmentPage";
import HomePage from "@src/pages/HomePage/HomePage";
import SignupForm from "@src/features/AuthFeatures/SignUp-Form/SignupForm";
import Loginform from "@src/features/AuthFeatures/LoginForm/Loginform";
import DepartmentSection from "@src/features/HomePageFeatures/components/Accordion/DepartmentSection";
import DepartmentDetails from "@src/features/HomePageFeatures/components/Accordion/DepartmentDetails";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "bookingappointment", element: <AppointmentPage /> },
      { path: "bookingsummary/:id", element: <BookingSummaryPage /> },
      { path: "departments", element: <DepartmentSection /> },
      { path: "departments/:title", element: <DepartmentDetails /> },
      { path: "/doctor/:id", element: <AppointmentPage /> },
    ],
  },
  {
    path: "/signup",
    element: <SignupForm />,
  },
  {
    path: "/login",
    element: <Loginform />,
  },
]);

export default AppRoutes;
