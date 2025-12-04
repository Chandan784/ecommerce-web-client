"use client";

import Slider from "react-slick";

const slides = [
  {
    id: 1,
    title: "Discover Amazing Products",
    subtitle: "High quality, affordable, and trending",
    image:
      "https://media.istockphoto.com/id/1425853190/photo/smart-phone-with-chopping-cart-parcel-box-sign-3d-render-concept-for.webp?a=1&b=1&s=612x612&w=0&k=20&c=OhKQtCO8DvKn1nH7fQTSd4upz3xwQpZwtCdr2tzBUnM=",
  },
  {
    id: 2,
    title: "Upgrade Your Style",
    subtitle: "Fashion that fits your personality",
    image:
      "https://media.istockphoto.com/id/684931302/photo/online-shopping-with-a-digital-tablet-computer-from-home.webp?a=1&b=1&s=612x612&w=0&k=20&c=VNlP876ATNDkUaB415NaFUJwR8WnuFqEl-fNq7qjl3o=",
  },
  {
    id: 3,
    title: "Tech You Love",
    subtitle: "Latest gadgets & electronics",
    image:
      "https://plus.unsplash.com/premium_photo-1676231418318-943f2ce6a744?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGlzcGxheXxlbnwwfHwwfHx8MA%3D%3D",
  },
];

export default function HeroSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  return (
    <div className="w-full relative">
      <Slider {...settings}>
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="relative w-full h-[180px] sm:h-[220px] md:h-[280px] lg:h-[350px]"
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover rounded-md"
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 bg-black/25 flex flex-col justify-center items-start p-4 sm:p-6 md:p-10">
              <h1 className="text-white font-bold text-base sm:text-lg md:text-2xl lg:text-3xl leading-snug">
                {slide.title}
              </h1>
              <p className="text-white text-[10px] sm:text-xs md:text-sm mt-1 md:mt-2 lg:mt-3">
                {slide.subtitle}
              </p>
              <button className="mt-3 sm:mt-4 px-4 py-1 sm:px-5 sm:py-2 md:px-6 md:py-3 bg-blue-600 text-white text-xs sm:text-sm md:text-base rounded hover:bg-blue-700">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
