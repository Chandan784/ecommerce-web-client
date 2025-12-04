"use client";

export default function OfferBanner() {
  return (
    <section className="relative py-14 mt-10 text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white overflow-hidden">
      {/* Floating Background Highlights */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>

      {/* Heading */}
      <h2 className="text-xl sm:text-4xl md:text-5xl font-extrabold drop-shadow-md leading-snug px-4 md:px-0">
        🔥 Mega Sale is Live —{" "}
        <span className="text-yellow-300">Flat 50% OFF!</span>
      </h2>

      {/* Subtitle */}
      <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-lg opacity-90 px-4 md:px-0">
        Shop Now & Save Big — Limited Time Only ⏳
      </p>

      {/* Button */}
      <button className="mt-5 bg-white text-blue-700 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-lg shadow-md hover:bg-gray-100 hover:scale-105 transition-all duration-300">
        View Deals
      </button>

      {/* Decorative Wave Bottom */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 80">
        <path
          fill="#fff"
          d="M0,32L80,37.3C160,43,320,53,480,58.7C640,64,800,64,960,58.7C1120,53,1280,43,1360,37.3L1440,32V80H1360C1280,80,1120,80,960,80C800,80,640,80,480,80C320,80,160,80,80,80H0Z"
        />
      </svg>
    </section>
  );
}
