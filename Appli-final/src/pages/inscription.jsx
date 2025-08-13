import { Link } from "react-router-dom"

export default function Inscription() {

    return<>
        <div className="bg-cover bg-center flex items-center justify-center" style={{backgroundImage: "url('/assets/aa.jpg')"}} >
            <div className="bg-white  w-[90%] rounded-3xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-center text-purple-700">INSCRIPTION</h2>
                <p className="text-sm text-center text-gray-600">Creer un nouveau compte</p>
                <form action="" className="space-y-4">
                    <input type="text" placeholder="Entrez votre nom" className="w-full px-4 py-2 rounded-2xl bg-purple-100 text-purple-700 placeholder-gray-500" required/>
                    <input type="text" placeholder="Entrez votre prenom" className="w-full px-4 py-2 rounded-2xl bg-purple-100 text-purple-700 placeholder-gray-500"/>
                    <input type="email" placeholder="Entrez votre email" className="w-full px-4 py-2 rounded-2xl bg-purple-100 text-purple-700 placeholder-gray-500"/>
                    <select name="" id="" className="w-full px-4 py-2 rounded-2xl bg-purple-100 text-purple-700">
                        <option value="">Selectionnez un role</option>
                        <option value="donateur">Donateur</option>
                        <option value="responsable">Responsable</option>
                    </select>
                    <input type="password" placeholder="Entrez votre mot de passe" className="w-full px-4 py-2 rounded-2xl bg-purple-100 text-purple-700 placeholder-gray-500"/>
                    <button type="submit" className="bg-purple-700 text-white w-[100%] rounded-3xl font-bold hover:bg-purple-900 transition ">S'INSCRIRE</button>
                </form>

                <p className="text-center mt-6 text-sm text-gray-600">Deja un compte? <Link to={"/connexion"} className="text-purple-700 font-bold underline" >connexion</Link></p>
            </div>
        </div>
    </>
}