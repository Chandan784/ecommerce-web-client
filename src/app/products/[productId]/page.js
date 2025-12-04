"use client";
import { useState } from "react";
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";

export default function ProductDetailsPage() {
  // Dummy Product Data
  const product = {
    id: 1,
    title: "Apple AirPods Pro 2nd Gen",
    brand: "Apple",
    sellingPrice: 18999,
    mrp: 24999,
    discount: 24, // %
    rating: 4.8,
    reviews: 1234,
    description:
      "Experience the next level of wireless audio with Apple AirPods Pro 2nd Gen. Enjoy Active Noise Cancellation, Adaptive Transparency, and superior sound quality. Perfect for music, calls, and workouts.",
    images: [
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1609692814858-f7cd2f0afa4f?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1616410011236-7a42121dd981?w=500&auto=format&fit=crop&q=60",
    ],
    highlights: [
      "Active Noise Cancellation",
      "Adaptive Transparency Mode",
      "Sweat and Water Resistant",
      "Up to 6 hours listening time",
    ],
    specifications: {
      Connectivity: "Bluetooth 5.3",
      "Battery Life": "Up to 6 hours",
      Weight: "5.4g per earbud",
      "Charging Case": "MagSafe compatible",
    },
  };

  const reviews = [
    {
      id: 1,
      name: "John Doe",
      rating: 5,
      comment: "Amazing product, really worth it!",
    },
    {
      id: 2,
      name: "Jane Smith",
      rating: 4,
      comment: "Good quality but a bit pricey.",
    },
    {
      id: 3,
      name: "Alex Johnson",
      rating: 5,
      comment: "Love it! Best AirPods I have used.",
    },
  ];

  const otherProducts = [
    {
      id: 2,
      title: "Samsung Galaxy Buds 2",
      price: 12999,
      img: "https://images.unsplash.com/photo-1612831666306-6cc7f937b6eb?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      title: "Sony WH-1000XM5",
      price: 24999,
      img: "https://images.unsplash.com/photo-1617335229832-4f1234eb401f?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      title: "Beats Studio3",
      price: 18999,
      img: "https://images.unsplash.com/photo-1614680374447-20c90a7f8c40?w=500&auto=format&fit=crop&q=60",
    },
  ];

  const [mainImage, setMainImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <section className="py-12 px-4 md:px-10 max-w-7xl mx-auto font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* ---------- LEFT: IMAGE GALLERY ---------- */}
        <div className="flex flex-col gap-4">
          <img
            src={mainImage}
            alt={product.title}
            className="w-full h-72 md:h-[450px] object-cover rounded-3xl shadow-xl"
          />
          <div className="flex gap-3 mt-2">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.title}-${i}`}
                className={`w-20 h-20 object-cover rounded-xl cursor-pointer border-2 ${
                  img === mainImage
                    ? "border-blue-600"
                    : "border-gray-200 hover:border-blue-400"
                } transition`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* ---------- RIGHT: PRODUCT INFO ---------- */}
        <div className="flex flex-col justify-between gap-6">
          {/* Title & Brand */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {product.title}
            </h1>
            <p className="text-gray-500 text-sm md:text-base mt-1">
              Brand: <span className="font-semibold">{product.brand}</span>
            </p>

            {/* Rating */}
            <div className="flex items-center text-yellow-400 mt-2 gap-2">
              {Array.from({ length: Math.floor(product.rating) }).map(
                (_, i) => (
                  <FaStar key={i} />
                )
              )}
              <span className="text-gray-600 text-sm md:text-base font-medium">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mt-3">
              <p className="text-blue-600 font-bold text-xl md:text-2xl">
                ₹{product.sellingPrice.toLocaleString()}
              </p>
              <p className="text-gray-400 line-through text-sm md:text-base">
                ₹{product.mrp.toLocaleString()}
              </p>
              <span className="bg-red-500 text-white text-xs md:text-sm font-semibold px-2 py-1 rounded">
                {product.discount}% OFF
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-3 mt-4">
              <span className="font-semibold text-gray-700">Quantity:</span>
              <div className="flex items-center border rounded-lg overflow-hidden">
                <button
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition"
                  onClick={decrementQuantity}
                >
                  -
                </button>
                <span className="px-4 py-1">{quantity}</span>
                <button
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition"
                  onClick={incrementQuantity}
                >
                  +
                </button>
              </div>
            </div>

            {/* Product Description */}
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Product Description
              </h3>
              <p className="text-gray-700 text-sm md:text-base">
                {product.description}
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Highlights
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {product.highlights.map((item, i) => (
                <li key={i} className="text-sm md:text-base">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Specifications
            </h3>
            <table className="w-full text-left text-gray-700 text-sm md:text-base">
              <tbody>
                {Object.entries(product.specifications).map(
                  ([key, value], i) => (
                    <tr key={i} className="border-b last:border-b-0">
                      <td className="py-2 font-medium text-gray-600">{key}</td>
                      <td className="py-2">{value}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
              <FaShoppingCart /> Add to Cart
            </button>
            <button className="flex-1 px-4 py-3 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition">
              Buy Now
            </button>
            <button className="px-3 py-3 bg-gray-100 text-red-500 rounded-lg hover:bg-gray-200 transition">
              <FaHeart />
            </button>
          </div>
        </div>
      </div>

      {/* ---------- CUSTOMER REVIEWS ---------- */}
      <div className="mt-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Customer Reviews
        </h2>
        <div className="flex flex-col gap-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-2 mb-2">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
                <span className="text-gray-600 font-medium">{review.name}</span>
              </div>
              <p className="text-gray-700 text-sm md:text-base">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- OTHER PRODUCTS ---------- */}
      <div className="mt-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          You May Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {otherProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition cursor-pointer"
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-36 object-cover"
              />
              <div className="p-2">
                <h3 className="text-gray-800 font-medium text-sm md:text-base">
                  {p.title}
                </h3>
                <p className="text-blue-600 font-bold text-sm md:text-base">
                  ₹{p.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
