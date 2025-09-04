import React from "react";

const SectionHeading = ({ title }) => {
  return (
    <div className="flex items-center justify-between w-full px-10 my-8">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 relative">
        {title}
        {/* Decorative underline */}
        <span className="absolute left-0 bottom-0 w-1/3 h-1 bg-black rounded"></span>
      </h2>

      {/* Optional "View All" button (can remove if not needed) */}
      <button className="text-sm text-gray-600 hover:text-black transition-colors duration-300">
        View All →
      </button>
    </div>
  );
};

export default SectionHeading;
