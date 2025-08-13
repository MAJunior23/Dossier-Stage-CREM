import { Link } from "react-router-dom"

export default function Login() {

    return<>
    <section>
                <section className="flex bg-white w-[60%] mx-auto mt-20 p-5 rounded-2xl justify-between gap-15">
                    <section className="w-[50%] pl-10">
                        <div className="flex gap-2 items-center">
                            <div className="bg-blue-500 text-white px-1 font-bold rounded-xl flex items-center h-7">F</div>
                            <p className="font-bold text-2xl">Finnger</p>
                        </div>
                        <div>
                            <h1 className="font-bold text-4xl mt-7">Holla, <br />Bon retour</h1>
                            <p className="text-sm text-gray-400 mt-3">Dépasse tes limites, suis tes progrès et atteins tes objectifs — ta performance commence ici.</p>
                        </div>
                        <form  action="" method="post" className="mt-10 w-[100%]">
                            <input type="email" placeholder="Email"   className="bg-gray-100 px-10 py-1 mt-3 w-[100%] rounded-md bg-blue-200 focus:outline-none focus:bg-blue-200 border-2  border-gray-300 focus:border-blue-400" required/>
                            <input type="password" placeholder="Password" className="bg-gray-100 px-10 py-1 mt-3 w-[100%] rounded-md bg-blue-200 focus:outline-none focus:bg-blue-200 border-2 border-gray-300 focus:border-blue-400" required/>
                           <div className="flex justify-between mt-3">
                                <div className="flex">
                                    <input type="checkbox" />
                                    <label htmlFor="" className="text-sm ">Remember me</label>
                                </div>
                                <div>
                                    <p className="text-sm">Forgot password?</p>
                                </div>
                           </div>
                           <button type="submit" className="w-[100%] bg-blue-400 text-white rounded-md mt-3 ">Sign In</button>
                           <p className="text-sm mt-3">Don't have an account? <Link to={"/signup"} className="text-blue-300">Sign up</Link></p>
                        </form>
                       
                    </section>
                    <section className="w-[50%]">
                        <img src="src/assets/connexion.jpg" alt="" className="w-[100%]"/>
                    </section>
                 </section>
                 </section>
    </>
    
}