import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import React from "react";

import Layout from "./componentes/Layout.jsx";
import App from "./App.jsx";
import Pc from "./paginas/Pc.jsx";
import Mobile from "./paginas/Mobile.jsx";
import Consoles from "./paginas/Consoles.jsx";
import Cadastro from "./paginas/Cadastro.jsx";
import { NoticiasProvider } from "./componentes/NoticiasContext.jsx";


const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <App /> },
      { path: "/pc", element: <Pc /> },
      { path: "/mobile", element: <Mobile /> },
      { path: "/consoles", element: <Consoles /> },
      { path: "/cadastro", element: <Cadastro /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <NoticiasProvider>
      <RouterProvider router={router} />
    </NoticiasProvider>
  </StrictMode>
);