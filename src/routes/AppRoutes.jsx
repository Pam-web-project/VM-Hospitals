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
import OurServices from "@src/features/HomePageFeatures/components/ourservices/OurServices";
import Readmore_Ourservices from "@src/features/HomePageFeatures/components/ourservices/Readmore_Ourservices";
import ContactUs from "@src/features/HomePageFeatures/components/GetInTouch/ContactUs";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "bookingappointment", element: <AppointmentPage /> },
      { path: "bookingsummary/:id", element: <BookingSummaryPage /> },
      {
        path: "contactus",
        element: <ContactUs />,
      },
      { path: "departments", element: <DepartmentSection /> },
      { path: "departments/:title", element: <DepartmentDetails /> },
      { path: "/bookingappointment/:id", element: <AppointmentPage /> },
      { path: "ourservices", element: <OurServices /> },
      { path: "readmore/:serviceName", element: <Readmore_Ourservices /> },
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
