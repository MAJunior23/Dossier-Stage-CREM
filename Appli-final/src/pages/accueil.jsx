import { Link } from 'react-router-dom';

function CardList() {
  return (
    <section
      className="flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('src/assets/9202.jpg')" }}
    >
      <div className="text-center bg-white bg-opacity-70 p-10 rounded-2xl shadow-lg max-w-xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Bienvenue !</h1>
        <div className="flex justify-center gap-6">
          <Link to="/login">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-lg font-semibold hover:bg-blue-700 transition">
              Se connecter
            </button>
          </Link>
          <Link to="/inscription">
            <button className="px-6 py-3 bg-green-600 text-white rounded-2xl text-lg font-semibold hover:bg-green-700 transition">
              S'inscrire
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CardList;
