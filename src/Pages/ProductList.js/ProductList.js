import React, { useMemo } from 'react';
import { FaFilter } from "react-icons/fa"; 
import content from "../../data/content.json"


const ProductList = ({categorytype}) => {
  const categories = content.categories;
  console.log(categories);
  console.log(categorytype);
  const categoryContent = useMemo(()=> {
   return categories.find((category)=> category.code===categorytype) 
  },[categorytype]);

  // console.log(categoryContent);

  

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Filter Section */}
        <div className="w-full lg:w-[20%] p-5 border border-gray-300 rounded-lg shadow-sm bg-white">
          <div className="flex justify-between items-center mb-4">
            <p className="text-base text-gray-600 font-semibold">Filter</p>
            {/* Filter Icon */}
            <FaFilter className="text-gray-500 text-lg" />
          </div>
          {/* Add filter options here */}
        </div>

        {/* Product Section */}
        <div className="flex-1 bg-white p-6 rounded-lg shadow-sm">
          <p className="text-base text-black font-semibold mb-4">{categoryContent.name}</p>
          {/* Add product cards here */}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
