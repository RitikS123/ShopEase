import React from "react";
import Hero from "../assets/Hero.png";

const HeroSection = () => {
  return (
    <div
      className="relative flex items-center bg-cover bg-center h-screen w-full"
      style={{
        backgroundImage: `url(${Hero})`,
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text container */}
      <main className="relative z-10 px-10 lg:px-24 flex flex-col justify-center h-full w-1/2">
        <h2 className="text-2xl text-white mb-4">T-Shirt / Tops</h2>

        <p className="text-white text-5xl md:text-6xl font-bold leading-tight">
          Summer Value Pack
        </p>

        <p className="mt-4 text-white text-xl md:text-2xl">
          cool / colorful / comfy
        </p>

        <button className="mt-6 border rounded border-black text-white bg-black w-44 h-12 hover:bg-white hover:text-black transition duration-300">
          Shop Now
        </button>
      </main>
    </div>
  );
};

export default HeroSection;
