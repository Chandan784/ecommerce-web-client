"use client";
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";

export default function BestSellerSection() {
  const products = [
    {
      id: 1,
      title: "Apple AirPods Pro 2nd Gen",
      price: 18999,
      rating: 5,
      img: "https://images.unsplash.com/photo-1606229158735-74a5c9c2d85b?q=80&w=700",
    },
    {
      id: 2,
      title: "Samsung Galaxy Smart Watch 5",
      price: 22999,
      rating: 4,
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=700",
    },
    {
      id: 3,
      title: "Nike Air Max Shoes",
      price: 7999,
      rating: 4,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=700",
    },
    {
      id: 4,
      title: "Canon EOS R6 Mark II Camera",
      price: 189999,
      rating: 5,
      img: "https://images.unsplash.com/photo-1519183071298-a2962be90b8e?q=80&w=700",
    },
  ];

  return (
    <section className="py-12 px-4 md:px-10 bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 tracking-tight">
        🏅 Top Selling This Week
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
        {/* LEFT GRID */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 h-full">
          {products.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-xl shadow-md 
              hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-32 sm:h-44 w-full object-cover rounded-t-xl 
                  group-hover:scale-105 transition-all duration-500"
                />
              </div>

              <div className="p-3 sm:p-4 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-gray-800 font-semibold text-xs sm:text-sm leading-tight group-hover:text-blue-600">
                    {item.title}
                  </h3>

                  <div className="flex items-center text-yellow-400 text-[10px] sm:text-xs mt-1">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                    <span className="ml-1 text-gray-500">{item.rating}.0</span>
                  </div>

                  <p className="text-blue-600 font-bold text-sm sm:text-lg mt-1">
                    ₹{item.price}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-2 sm:mt-3">
                  <button
                    className="flex items-center gap-1 sm:gap-2 bg-blue-600 text-white 
                    px-2 sm:px-3 py-1 sm:py-2 rounded text-[10px] sm:text-sm hover:bg-blue-700"
                  >
                    <FaShoppingCart size={12} /> Add
                  </button>
                  <FaHeart className="text-red-500 text-lg sm:text-xl hover:scale-110 cursor-pointer transition" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-full flex items-stretch">
          <img
            src="https://media.istockphoto.com/id/2247112825/photo/amazed-woman-in-winter-buying-online-at-home.webp?a=1&b=1&s=612x612&w=0&k=20&c=CR0vuxONugBtcrW0C-epthgFYksbKrLW4oBRqxEnGNg="
            alt="bestseller-banner"
            className="rounded-2xl shadow-lg object-cover w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}
