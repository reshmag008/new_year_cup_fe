import React from "react";
import banner from '../assets/banner.jpeg'
import { Link, useNavigate } from 'react-router-dom';
import { Users, UserPlus, UserRound, Phone } from "lucide-react";

const HomePage = () => {
   const navigate = useNavigate();
  return (
    <div className="flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-md w-full">
        <img
          src={banner}   // replace with your image path or URL
          alt="Poster"
          className="w-full h-auto object-cover"
        />


<div className="space-y-4 p-4">

  {/* Players & Register Buttons */}
  <div className="grid grid-cols-2 gap-3">

    <button
      type="button"
      onClick={() => navigate("/players")}
      className="
        flex items-center justify-center gap-2
        rounded-xl border border-blue-400/40
        bg-gradient-to-r from-blue-700 to-blue-500
        px-4 py-4
        text-sm font-black uppercase tracking-wider text-white
        shadow-lg shadow-blue-900/20
        transition-all duration-200
        hover:-translate-y-0.5 hover:from-blue-800 hover:to-blue-600
        active:scale-95
      "
    >
      <Users className="h-5 w-5" />
      Players
    </button>

    <button
      type="button"
      onClick={() => navigate("/register")}
      className="
        flex items-center justify-center gap-2
        rounded-xl border border-yellow-300/50
        bg-gradient-to-r from-yellow-500 to-amber-400
        px-4 py-4
        text-sm font-black uppercase tracking-wider text-blue-950
        shadow-lg shadow-yellow-900/10
        transition-all duration-200
        hover:-translate-y-0.5 hover:from-yellow-400 hover:to-amber-300
        active:scale-95
      "
    >
      <UserPlus className="h-5 w-5" />
      Register
    </button>

  </div>

  



</div>




       


      </div>
    </div>
  );
};

export default HomePage;