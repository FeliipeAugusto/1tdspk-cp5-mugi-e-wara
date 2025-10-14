import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import React from "react";
import App from "./App.jsx";
import Pc from "./paginas/Pc.jsx";
import Mobile from "./paginas/Mobile.jsx";
import Consoles from "./paginas/Consoles.jsx";







const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
{
    path: "/pc",
    element: <Pc />, 
  },
{
    path: "/mobile",
    element: <Mobile />, 
  },
{
    path: "/consoles",
    element: <Consoles />, 
  },

]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
