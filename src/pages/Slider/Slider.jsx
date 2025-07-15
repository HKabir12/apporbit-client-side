import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    id: 1,
    title: "Launch Your Product with Impact",
    subtitle: "AppOrbit helps you showcase, get feedback, and grow.",
    img: "https://i.ibb.co/pjmNZL3/product-launch.jpg",
  },
  {
    id: 2,
    title: "Discover Game-Changing Innovations",
    subtitle: "Explore trending tech, apps, and SaaS tools today.",
    img: "https://i.ibb.co/kKzmV7j/discover-innovation.jpg",
  },
  {
    id: 3,
    title: "Join the AppOrbit Community",
    subtitle: "Connect with creators, makers, and early adopters.",
    img: "https://i.ibb.co/DQKYd3M/community.jpg",
  },
];

const Slider = () => {
  return (
    <div className="w-full h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[85vh] overflow-hidden">
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[85vh] bg-cover bg-center flex flex-col justify-center items-center text-center px-4 sm:px-6"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              <div className="bg-black bg-opacity-60 p-4 sm:p-6 md:p-8 rounded-lg max-w-xl">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4">
                  {slide.title}
                </h2>
                <p className="text-white text-sm sm:text-base md:text-lg">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
