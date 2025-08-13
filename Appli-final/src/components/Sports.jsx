import React from "react";

function SportsGridImages() {
  const sports = [
    { 
      name: "Football", 
      img: "src/assets/ballon-football-realiste-isole-vecteur-blanc_1284-41932.jpg" 
    },
    { 
      name: "Basketball", 
      img: "src/assets/bien-choisir-son-ballon-de-basket.jpg" 
    },
    { 
      name: "Tennis", 
      img: "src/assets/cbe8e.jpg" 
    },
    { 
      name: "Volley-ball", 
      img: "src/assets/téléchargement (5).png" 
    },
    { 
      name: "Handball", 
      img: "src/assets/téléchargement (7).jpeg" 
    },
    { 
      name: "Rugby", 
      img: "src/assets/istockphoto-1081837792-612x612.jpg" 
    },
    { 
      name: "Athlétisme", 
      img: "src/assets/téléchargement (8).jpeg" 
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Disciplines sportives</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {sports.map((sport, index) => (
          <div
            key={index}
            className="relative group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer"
          >
            <img
              src={sport.img}
              alt={sport.name}
              className="w-full h-28 object-cover transform group-hover:scale-105 transition"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <span className="text-white text-lg font-semibold">{sport.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SportsGridImages;