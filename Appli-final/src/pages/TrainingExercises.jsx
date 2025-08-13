import React, { useState } from "react";
import DateHeader from "../components/DateHeader";
import { CheckCircle, Dumbbell, Clock } from "lucide-react";

function TrainingExercises() {
  const [exercises, setExercises] = useState([
    {
      id: 1,
      name: "Sprint 100m",
      description: "Course explosive sur 100 mètres.",
      duration: "5 min",
      intensity: "Élevée",
      done: false,
      icon: <Dumbbell className="text-red-500 w-6 h-6" />
    },
    {
      id: 2,
      name: "Pompes",
      description: "Série de 20 répétitions.",
      duration: "10 min",
      intensity: "Moyenne",
      done: false,
      icon: <Dumbbell className="text-blue-500 w-6 h-6" />
    },
    {
      id: 3,
      name: "Étirements",
      description: "Assouplissement des muscles après l'effort.",
      duration: "8 min",
      intensity: "Faible",
      done: false,
      icon: <Clock className="text-green-500 w-6 h-6" />
    }
  ]);

  const toggleDone = (id) => {
    setExercises(
      exercises.map((ex) =>
        ex.id === id ? { ...ex, done: !ex.done } : ex
      )
    );
  };

  return (
    <div className="p-4">
      <DateHeader />
      <h2 className="text-xl font-bold text-gray-800 mb-4">Programme d'entraînement</h2>
      <div className="space-y-4">
        {exercises.map((ex) => (
          <div
            key={ex.id}
            className={`flex items-center justify-between p-4 rounded-lg shadow-md transition ${
              ex.done ? "bg-green-100" : "bg-white"
            }`}
          >
            <div className="flex items-center space-x-4">
              {ex.icon}
              <div>
                <h3 className="font-semibold">{ex.name}</h3>
                <p className="text-sm text-gray-500">{ex.description}</p>
                <div className="flex space-x-4 text-xs text-gray-600 mt-1">
                  <span>Durée : {ex.duration}</span>
                  <span>Intensité : {ex.intensity}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => toggleDone(ex.id)}
              className={`flex items-center px-3 py-1 rounded-full text-sm font-medium transition ${
                ex.done
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-green-200"
              }`}
            >
              {ex.done ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-1" /> Terminé
                </>
              ) : (
                "Marquer"
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrainingExercises;