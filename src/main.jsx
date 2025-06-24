import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@src/index.css";
import { RouterProvider } from "react-router-dom";
import AppRoutes from "@src/routes/AppRoutes.jsx";

import { DoctorListProvider } from "@src/context/DoctorListContext";

window.history.scrollRestoration = "manual";
window.scrollTo(0, 0);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <DoctorListProvider>
      <RouterProvider router={AppRoutes}></RouterProvider>
    </DoctorListProvider>
  </StrictMode>
);
