import {UserCircle, ArrowLeft} from "lucide-react"
import { Link } from "react-router-dom"

export default function Signup() {

    return<>
            <section className="bg-white w-[80%] absolute flex rounded-xl p-5 gap-15">
            <section className=" bg-amber-300 rounded-xl w-[800px]">
                <img src="src/assets/ins.jpg" alt="" />
                <div className="flex gap-3">
                    <div className="bg-white text-4xl px-1 rounded-xl py-1 text-green-800">H</div>
                    <p className="text-white text-2xl">Home Away</p>
                </div>
                <div className="absolute ">
                    <button><ArrowLeft/></button>
                    <p className="text-white text-3xl">Away from Home <br /> Yet Feels Like Home </p>
                </div>
            </section>
            <section className=" w-[1000px]">
            <div className=" mx-60 my-5 ">
                       <UserCircle className="text-gray-400 mx-5"/> 
                       <p className="text-xl">SignUp</p>
                       <p className="mx-5">as</p>
                    </div>
                    <div className="flex gap-3 mx-50">
                        <button className="bg-blue-500 text-white w-30 rounded-sm">User</button>
                        <button className="bg-gray-100 text-blue-500 w-30 rounded-sm">Business</button>
                    </div>
                    <form action="" className="flex flex-col ">
                        <div className="gap-3">
                            <input type="text" placeholder="First name" className="bg-gray-100 px-10 py-1 mt-3 w-50 rounded-md bg-blue-200 focus:outline-none focus:bg-blue-200 border-2  border-gray-300 focus:border-blue-400" required/>
                            <input type="text" placeholder="Last name" className="bg-gray-100 px-10 py-1 mt-3 w-50 rounded-md bg-blue-200 focus:outline-none focus:bg-blue-200 border-2 mx-20 border-gray-300 focus:border-blue-400" required/>
                        </div>
                        <input type="email" placeholder="Email" className="bg-gray-100 px-10 py-1 mt-3 w-[70%] rounded-md bg-blue-200 focus:outline-none focus:bg-blue-200 border-2  border-gray-300 focus:border-blue-400" required/>
                        <input type="password" placeholder="Password" className="bg-gray-100 px-10 py-1 mt-3 w-[70%] rounded-md bg-blue-200 focus:outline-none focus:bg-blue-200 border-2  border-gray-300 focus:border-blue-400" required/>
                        <input type="checkbox" />
                        <label htmlFor="">I agree to the <b>Term & Condition</b></label>
                        <button type="submit" className="bg-blue-500 px-5 mx-30 w-80 rounded-xl">SIGN UP</button>
                    </form>

                    <p>Already havee an account? <Link to={"/login"} className="text-blue-800">Login</Link> </p>
                    <p>or</p>
                    <div className="flex">
                        <button className="">Google</button>
                        <button>Apple</button>
                    </div>
            </section>
            </section>
    </>
    
}