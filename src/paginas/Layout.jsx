import React from "react";
import { Outlet } from "react-router-dom"; 
import Menu from "../paginas/Menu.jsx";
import Footer from "../paginas/Footer.jsx";

export default function Layout() {
  return (
    <div>
      <Menu /> 
      <main className="p-6">
        <Outlet /> 
      </main>
      <Footer /> 
    </div>
  );
}
