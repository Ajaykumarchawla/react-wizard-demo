import { createBrowserRouter, Navigate, redirect } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import UserData from "../pages/UserData";
import UserAddress from "../pages/UserAddress";
import Summary from "../pages/Summary";

const LS_KEY = "wizard-state-v1";
const getState = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || "{}"); } catch { return {}; }
};

const requireUser = () => {
  const s = getState();
  if (!s.user) throw redirect("/user-data");
  return null;
};

const requireAll = () => {
  const s = getState();
  if (!s.user) throw redirect("/user-data");
  if (!s.address) throw redirect("/user-address");
  return null;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <div>Something went wrong.</div>,
    children: [
      { index: true, element: <Navigate to="/user-data" replace /> },
      { path: "user-data", element: <UserData /> },
      { path: "user-address", loader: requireUser, element: <UserAddress /> },
      { path: "summary", loader: requireAll, element: <Summary /> },
      { path: "*", element: <div>404 — Not found</div> },
    ],
  },
]);
