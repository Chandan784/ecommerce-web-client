"use client";

export default function CategorySection() {
  const categories = [
    {
      name: "Mobiles",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
    {
      name: "Shoes",
      img: "https://images.unsplash.com/photo-1528701800489-20be8c7574aa",
    },
    {
      name: "Fashion",
      img: "https://images.unsplash.com/photo-1445205170230-053b83016050",
    },
    {
      name: "Laptops",
      img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
    },
    {
      name: "Headphones",
      img: "https://images.unsplash.com/photo-1516116216624-53e697fedbe2",
    },
  ];

  return (
    <section className="py-10 px-4 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">
        Shop by <span className="text-blue-600">Category</span>
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1 max-w-4xl mx-auto">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="flex flex-col items-center bg-white rounded-xl p-3 hover:shadow-lg transition cursor-pointer"
          >
            {/* Small Rounded Image */}
            <div className="w-20 h-20 md:w-16 md:h-16 rounded-full overflow-hidden shadow-sm">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover hover:scale-110 transition duration-300"
              />
            </div>

            {/* Category Name */}
            <h3 className="text-center text-gray-900 font-medium text-xs md:text-sm mt-2">
              {cat.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
