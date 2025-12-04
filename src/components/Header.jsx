"use client";
import { useState } from "react";

import {
  FaHome,
  FaShoppingCart,
  FaThLarge,
  FaTags,
  FaUser,
  FaSearch,
  FaHeart,
} from "react-icons/fa";

export default function Header() {
  const [search, setSearch] = useState("");
  const navItems = [
    { id: "home", label: "Home", icon: <FaHome /> },
    { id: "shop", label: "Shop", icon: <FaThLarge /> },
    { id: "offers", label: "Offers", icon: <FaTags /> },
    { id: "cart", label: "Cart", icon: <FaShoppingCart /> },
    { id: "profile", label: "Profile", icon: <FaUser /> },
  ];
  const [active, setActive] = useState("home");

  return (
    <>
      {/* --- Header --- */}
      <header className="flex items-center justify-between px-6 py-4 shadow-md bg-white sticky top-0 z-50">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">
          ShopKart
        </h1>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex items-center w-1/2 bg-gray-100 rounded-full px-4 py-2">
          <FaSearch className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent outline-none text-sm"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-xl">
          {/* Desktop: all icons */}
          <div className="hidden md:flex items-center gap-6">
            <FaShoppingCart className="cursor-pointer hover:text-blue-600 transition" />
            <FaUser className="cursor-pointer hover:text-blue-600 transition" />
            <FaHeart className="cursor-pointer hover:text-pink-600 transition" />
          </div>

          {/* Mobile: only favorite icon */}
          <div className="md:hidden">
            <FaHeart className="cursor-pointer hover:text-pink-600 transition" />
          </div>
        </div>
      </header>

      {/* --- Mobile Bottom Navigation --- */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white shadow-t-lg border-t z-50">
        <ul className="flex justify-around items-center py-2">
          {navItems.map((item) => (
            <li
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                active === item.id
                  ? "text-blue-600 scale-110"
                  : "text-gray-500 hover:text-blue-500 hover:scale-105"
              }`}
            >
              <div className="text-xl">{item.icon}</div>
              <span className="text-xs mt-1 font-medium">{item.label}</span>
              {active === item.id && (
                <div className="w-6 h-1 bg-blue-600 rounded-full mt-1 animate-pulse"></div>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
