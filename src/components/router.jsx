import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import PackageDetail from "./PackageDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/package/:id",
    element: <PackageDetail />,
  },
]);

export default router;