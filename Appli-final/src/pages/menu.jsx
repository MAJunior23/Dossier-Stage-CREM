import React from "react";
import SportsGridImages from "../components/Sports";
import { Link } from "react-router-dom";

function Menu() {
  return (
    <div className="min-h-screen bg-white-300">
      <header className="flex justify-between items-center bg-gradient-to-r from-orange-900 via-orange-600 to-yellow-200 text-white py-4 px-6 shadow-lg">
        <div className="flex items-center space-x-3">
          <img src="" alt="Logo" className="w-10 h-10 object-contain" />

          <i className="text-2xl font-bold">Performance Pulse</i>
        </div>

        <nav className="flex space-x-4">
          <Link to="/profil">
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2 rounded-full shadow-lg hover:from-blue-700 hover:to-indigo-800 transition">
              Profil
            </button>
          </Link>

          <button className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-2 rounded-full shadow-lg hover:from-blue-700 hover:to-indigo-800 transition">
            Terrain de jeu
          </button>
        </nav>
      </header>

      

      <SportsGridImages />
      
    </div>
  );
}

export default Menu;
