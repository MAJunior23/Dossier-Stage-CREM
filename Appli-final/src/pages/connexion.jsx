import { Link } from "react-router-dom"

export default function Connexion() {
    return <>
        return<>
        <div className="bg-purple-100 flex items-center justify-center">
            <div className="bg-white w-[90%] rounded-3xl shadow-lg p-8">
                <h2 className="text-2xl text-center font-bold text-purple-700">CONNEXION</h2>
                <p className="text-sm text-center text-gray-600">Pour continuer</p>
                <form action="" method=" post"  className="space-y-4">
                    <input type="email" placeholder="Entrez votre email" required className="w-full px-4 py-2 rounded-xl bg-purple-100 text-purple-700 placeholder-gray-500"/>
                    <input type="password" placeholder="Entrez votre mot de passe" required className="w-full px-4 py-2 rounded-xl bg-purple-100 text-purple-700 placeholder-gray-500"/>
                    <button type="submit" className="bg-purple-700 w-[100%] rounded-2xl text-white founded-3xl placeholder-gray-500 font-bold hover:bg-purple-900 transition">Se connecter</button>
                </form>

                <p className="text-center mt-6 text-sm text-gray-600">pas encore inscrit? <Link to={"/inscription"} className="text-purple-700 font-bold">inscription</Link> </p>
            </div>
        </div>
    </>
    </>
}