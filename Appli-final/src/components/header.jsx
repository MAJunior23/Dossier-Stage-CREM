import React from 'react';

function Header() {
  return (
    <div>
   <header className='flex justify-between items-center bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-600 text-white py-4 px-6 shadow-lg'>
            
            <div className='flex items-center space-x-3'>
             <img
             src=''
             alt='Logo'
             className='w-10 h-10 object-contain'
             />
         
             <span className='text-2xl font-bold'>Performance Pulse</span>
            </div>
         
            
             
               <nav className="flex space-x-4">
               <Link to='/profil'>
                 <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2 rounded-full shadow-lg hover:from-blue-700 hover:to-indigo-800 transition">
                   Profil
                 </button>
                 </Link>
         
                 <button className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-2 rounded-full shadow-lg hover:from-blue-700 hover:to-indigo-800 transition">
                   Terrain de jeu
                 </button>
               </nav>
            </header>
            </div>
  );
}

export default Header;
