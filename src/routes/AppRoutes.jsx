import { createBrowserRouter } from "react-router-dom";
import App from "@src/App";

const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: (
      <div>Oops! Something went wrong. Please try again later.</div>
    ),
  },
]);

export default AppRoutes;
