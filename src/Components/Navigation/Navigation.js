import React from "react";
// import { Search, Heart, ShoppingCart, User } from "lucide-react"; // Lucide icons (optional)
import { FaHeart, FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import './Navigation.css'
const Navigation = () => {
  return (
    <nav className="flex items-center py-6 px-8 justify-between bg-white shadow-md">
      {/* Logo */}
      <div>
        <a className="text-3xl font-bold text-black" href="/">
          ShopEase
        </a>
      </div>

      {/* Nav Items */}
      <div className="flex flex-wrap items-center gap-10 flex-1 justify-center">
        <ul className="flex gap-14 text-gray-600 text-lg font-medium">
          <li>
            <NavLink  className={({isActive})=> isActive ? 'active-link':''} to="/">
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink className={({isActive})=> isActive ? 'active-link':''} to="/men">
              Men
            </NavLink>
          </li>
          <li>
            <NavLink className={({isActive})=> isActive ? 'active-link':''} to="/women">
              Women
            </NavLink>
          </li>
          <li>
            <NavLink className={({isActive})=> isActive ? 'active-link':''} to="/kid">
              Kids
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Search Bar */}
      <div className="flex flex-1 justify-center px-8">
        <div className="flex items-center border rounded-full px-3 py-1 shadow-sm w-72">
          <input
            type="text"
            className="flex-1 px-3 py-2 outline-none text-gray-700"
            placeholder="Search..."
          />
          {/* If you use lucide-react */}
          {/* <Search className="text-gray-500 cursor-pointer" size={20} /> */}

          {/* FontAwesome Search Icon */}
          <i className="fa fa-search text-gray-500 cursor-pointer"></i>
        </div>
      </div>

      {/* Action Items */}
      <div className="flex flex-wrap items-center gap-4">
        <ul className="flex items-center gap-8 text-xl text-gray-700">
          <li><FaSearch className="text-gray-500" /></li>
          <li><FaHeart className="text-red-500" /></li>
          <li><FaShoppingCart className="text-blue-500"/></li>
          <li><FaUser className="text-green-500" /></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
