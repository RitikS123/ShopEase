import React from "react";
import { FaArrowRight } from "react-icons/fa"; // arrow icon

const Card = ({ imagePath, title, description, actionArrow }) => {
  return (
    <div className="group flex flex-col items-center rounded-2xl border bg-white shadow-md hover:shadow-lg transition-shadow duration-300 p-5 cursor-pointer">
      {/* Image */}
      <div className="overflow-hidden rounded-xl">
        <img
          className="h-[260px] w-[240px] object-cover transform group-hover:scale-105 transition-transform duration-300"
          src={imagePath}
          alt={title}
        />
      </div>

      {/* Text Content */}
      <div className="flex w-full justify-between items-center mt-4">
        <div className="flex flex-col">
          <p className="text-lg font-semibold text-gray-800">{title}</p>
          {description && (
            <p className="text-sm text-gray-500">{description}</p>
          )}
        </div>

        {/* Arrow (optional) */}
        {actionArrow && (
          <div className="text-gray-500 group-hover:text-black transition-colors duration-300">
            <FaArrowRight size={18} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
