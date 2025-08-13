import React from "react";

function DateHeader() {
  // Noms abrégés des jours en français
  const joursSemaine = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];

  // Obtenir la date d'aujourd'hui
  const aujourdHui = new Date();

  // Générer les 7 jours de la semaine en cours
  const jours = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(aujourdHui);
    date.setDate(aujourdHui.getDate() - aujourdHui.getDay() + i); // début de semaine
    return {
      day: joursSemaine[date.getDay()],
      date: date.getDate(),
      selected: date.toDateString() === aujourdHui.toDateString()
    };
  });

  // Mois et année actuels
  const moisAnnee = aujourdHui.toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric"
  });

  return (
    <div className="w-full text-center py-4">
      {/* Mois + année */}
      <h2 className="text-gray-700 font-medium mb-3">{moisAnnee}</h2>

      {/* Bloc des jours */}
      <div className="flex justify-around">
        {jours.map((d, i) => (
          <div
            key={i}
            className={`flex flex-col items-center px-2 py-1 rounded-lg shadow-md border ${
              d.selected ? "bg-blue-500 text-white" : "bg-white text-gray-800"
            }`}
            style={{ minWidth: "50px" }}
          >
            <span className="text-xs">{d.day}</span>
            <span className="font-bold">{d.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DateHeader;