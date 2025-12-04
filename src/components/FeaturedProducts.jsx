"use client";
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";
import { useRouter } from "next/navigation";
export default function FeaturedProducts() {
  const router = useRouter();
  const products = [
    {
      id: 1,
      title: "Wireless Bluetooth Headphones",
      price: 2499,
      rating: 4.5,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=700",
    },
    {
      id: 2,
      title: "Smart Watch Pro Max",
      price: 3999,
      rating: 4.7,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=700",
    },
    {
      id: 3,
      title: "Men's Black Stylish Shoes",
      price: 1599,
      rating: 4.2,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=700",
    },
    {
      id: 4,
      title: "DSLR Professional Camera",
      price: 49999,
      rating: 4.9,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=700",
    },
  ];
  return (
    <section className="py-12 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
        Featured Products
      </h2>

      {/* Mobile → Horizontal Scroll | Desktop → 4 Column grid */}
      <div
        className="
          grid grid-cols-1 gap-6
          md:grid md:grid-cols-4 md:gap-8
          md:overflow-visible
          scrollbar-hide
        "
      >
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => router.push("/products/653653")}
            className="min-w-[260px] md:min-w-0 flex-shrink-0 bg-white p-4 rounded-lg shadow hover:-translate-y-2 transition cursor-pointer "
          >
            <img
              src={product.img}
              alt={product.title}
              className="rounded-md h-40 w-full object-cover"
            />

            <h3 className="font-semibold mt-3 text-gray-800">
              {product.title}
            </h3>

            <div className="flex items-center text-yellow-400 text-sm mt-1">
              {Array.from({ length: Math.round(product.rating) }).map(
                (_, i) => (
                  <FaStar key={i} />
                )
              )}
              <span className="ml-2 text-gray-500 text-[13px]">
                {product.rating}
              </span>
            </div>

            <p className="text-lg font-bold mt-2 text-blue-600">
              ₹{product.price}
            </p>

            <div className="flex justify-between items-center mt-3">
              <button className="px-3 py-2 bg-blue-600 text-white rounded text-sm flex gap-1 items-center hover:bg-blue-700">
                <FaShoppingCart /> Add to Cart
              </button>
              <button className="text-red-500 text-xl">
                <FaHeart />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
