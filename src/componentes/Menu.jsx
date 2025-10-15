import React from "react";
import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <header className="bg-[#201f1f] text-white h-20 px-[550px] shadow-md shadow-purple-600 flex justify-between items-center">
      <div className="logo flex items-center gap-2.5 mr-60">
        <img
          src="https://images.vexels.com/media/users/3/208298/isolated/preview/288f9cd4b6ae6ed6eaa8a4b3a4bfca65-icone-de-joystick-de-jogador.png"
          alt="Logo"
          className="w-11 h-11 object-contain"
        />
        <h1 className="text-[22px] font-semibold">
          SuperNova <span className="text-[#7a2cff]">News</span>
        </h1>
      </div>

      <nav className="flex items-center justify-center">
        <ul className="flex gap-15 list-none">
          <li><Link to="/" className="hover:text-purple-500">Início</Link></li>
          <li><Link to="/pc" className="hover:text-purple-500">PC</Link></li>
          <li><Link to="/consoles" className="hover:text-purple-500">Consoles</Link></li>
          <li><Link to="/mobile" className="hover:text-purple-500">Mobile</Link></li>
          <li><Link to="/cadastro" className="hover:text-purple-500">Cadastrar notícias</Link></li>
        </ul>
      </nav>
    </header>
  );
}
