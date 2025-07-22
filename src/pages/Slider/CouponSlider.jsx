import { useQuery } from "@tanstack/react-query";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import toast from "react-hot-toast";
import { Copy } from "lucide-react"; // Make sure this is installed and imported
import useAxios from "../../hooks/useAxios";

const CouponSlider = () => {
  const axiosPublic = useAxios();

  const {
    data: coupons = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["coupons"],
    queryFn: async () => {
      const res = await axiosPublic.get("/coupons");
      return res.data;
    },
  });

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    toast.success("Coupon copied!");
  };

  if (isLoading) {
    return (
      <div className="text-center py-10 text-lg font-semibold">
        Loading coupons...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-10 text-red-500">
        Failed to load coupons. Please try again later.
      </div>
    );
  }

  return (
    <section className="my-16 px-4 max-w-screen-xl mx-auto font-sans">
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-purple-800 to-indigo-900 text-white rounded-2xl shadow-2xl p-8 text-center mb-12 overflow-hidden">
        <div className="absolute inset-0 transform -skew-x-12 bg-purple-700 opacity-40" />
        <div className="absolute inset-0 transform skew-x-12 bg-indigo-800 opacity-40" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-pink-400 mb-2">
            Grab Your Exclusive Coupons Now!
          </h2>
          <p className="text-lg md:text-xl text-gray-200">
            Unlock amazing discounts before they expire!
          </p>
        </div>
      </div>

      {/* Swiper Slider */}
      <Swiper
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        autoplay={{ delay: 3000 }}
        spaceBetween={20}
        modules={[Autoplay]}
      >
        {coupons.map((coupon) => (
          <SwiperSlide key={coupon._id} className="flex justify-center">
            <div className="w-full max-w-md card bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-xl p-5 h-full flex flex-col justify-between rounded-xl">
              <div className="mb-3">
                <h3 className="text-xl font-bold flex items-center justify-between">
                  <div className="text-center text-3xl lg:text-4xl font-bold mb-4 text-Tangerine drop-shadow-md">{coupon.code}</div>
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="btn btn-xs btn-outline text-white border-white ml-2"
                  >
                    <Copy size={16} />
                  </button>
                </h3>
                <p className="mt-1">{coupon.description}</p>
              </div>
              <div>
                <p className="text-lg font-semibold">
                  💸 {coupon.discount}% OFF
                </p>
                <p className="text-sm">
                  Expires on:{" "}
                  {new Date(coupon.expiry).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default CouponSlider;
