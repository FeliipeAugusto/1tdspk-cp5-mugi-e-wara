import React from "react";
import { Outlet } from "react-router-dom"; 
import App from "../App.jsx";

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
