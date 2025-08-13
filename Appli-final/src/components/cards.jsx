

export default function Card({name, image}) {

    return<>
        <section className="bg-white w-[60%] mx-auto py-5 px-4 rounded-xl flex gap-3 items-center justify-center mt-5">
            <div className="bg-gray-200 w-20 h-20 rounded-full overflow-hidden">
                <img className="w-[100%] h-auto" src={image} alt="" />
            </div>
            <div className="w-[60%]">
                <h1 className="font-bold">{name}</h1>
                <p className="text-sm text-gray-600 my-3">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minima <br />quam impedit aut.
                </p>
                <h2 className="font-bold text-gray-400">
                    Published in 3 min ago
                </h2>
            </div>
            <div className="flex gap-3">
                <button className="text-black  font-bold">See More</button>
                <button className=" bg-black text-white rounded-3xl px-3 py-2 hover:bg-orange-500 transition duration-.3">Follow</button>
            </div>
        </section>
    </>
    
}