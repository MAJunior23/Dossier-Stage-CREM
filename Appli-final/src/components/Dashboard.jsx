import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";

const sampleData = [
  { time: "10:00", speed: 22, heartRate: 110 },
  { time: "10:01", speed: 24, heartRate: 120 },
  { time: "10:02", speed: 26, heartRate: 125 },
  { time: "10:03", speed: 23, heartRate: 118 },
  { time: "14:00", speed: 25, heartRate: 123 },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Mon Tableau de Bord
        </h1>
        <div className="space-x-4">
          <Link to="/TrainingExercises">
            <button className="bg-gradient-to-r from-orange-400 to-orange-400 text-white px-5 py-2 rounded-full shadow-lg hover:from-blue-700 hover:to-indigo-800 transition">
              Programme d'entrainement
            </button>
          </Link>
          <button className="bg-gradient-to-r from-orange-400 to-orange-400 text-white px-5 py-2 rounded-full shadow-lg hover:from-blue-700 hover:to-indigo-800 transition">
            Postuler
          </button>
        </div>
      </header>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-lg border-t-4 border-blue-500">
          <p className="text-sm text-gray-500">Vitesse</p>
          <p className="text-2xl font-bold text-blue-600">25 km/h</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-lg border-t-4 border-red-500">
          <p className="text-sm text-gray-500">Fréquence Cardiaque</p>
          <p className="text-xl font-bold text-red-500">123 bpm</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-lg border-t-4 border-orange-500">
          <p className="text-sm text-gray-500">Calories</p>
          <p className="text-xl font-bold text-orange-500">215 kcal</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-lg border-t-4 border-green-500">
          <p className="text-sm text-gray-500">Distance</p>
          <p className="text-xl font-bold text-green-600">3.8 km</p>
        </div>
      </section>

      <section className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Performances récentes
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={sampleData}>
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="speed"
              stroke="#3b82f6"
              name="Vitesse"
            />
            <Line
              type="monotone"
              dataKey="heartRate"
              stroke="#ef4444"
              name="Fréquence Cardiaque"
            />
          </LineChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}

export default Dashboard;
