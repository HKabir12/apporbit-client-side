import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Slider = () => {
  const slides = [
    {
      id: 1,
      title: "Discover Tomorrow's Innovations Today",
      description:
        "Explore a curated collection of cutting-edge products and groundbreaking ideas. Your next big discovery awaits!",
      imageUrl:
        "https://placehold.co/1920x1080/1a202c/6A0DAD?text=Innovation+Discovery",
      buttonText: "Browse Products",
      buttonLink: "/ww?products",
    },
    {
      id: 2,
      title: "Launch Your Vision to the World",
      description:
        "Have a product or idea? Share it with our vibrant community and get the exposure you deserve. It's free!",
      imageUrl:
        "https://placehold.co/1920x1080/2d3748/6A0DAD?text=Launch+Your+Product",
      buttonText: "Submit Your Product",
      buttonLink: "fgsubmit",
    },
    {
      id: 3,
      title: "Connect, Collaborate, Create",
      description:
        "Join a thriving network of innovators, entrepreneurs, and tech enthusiasts. Build the future, together.",
      imageUrl:
        "https://placehold.co/1920x1080/4a5568/6A0DAD?text=Community+Building",
      buttonText: "Join Community",
      buttonLink: "gfgfdcommunity",
    },
  ];

  return (
    <section className="w-full pl-4 overflow-hidden font-sans pt-5 rounded-2xl">
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        loop={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="w-full h-[60vh] md:h-[70vh] lg:h-[55vh] xl:h-[50vh]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative w-full h-full bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url(${slide.imageUrl})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-60" />

              <div className="relative z-10 text-center text-white max-w-screen-xl mx-auto px-4 md:px-8 space-y-6">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent animate-fade-in-down">
                  {slide.title}
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-200 animate-fade-in-up">
                  {slide.description}
                </p>
                <a
                  href={slide.buttonLink}
                  className="inline-block px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-semibold rounded-full shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-1 hover:scale-105"
                >
                  {slide.buttonText}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Slider;
