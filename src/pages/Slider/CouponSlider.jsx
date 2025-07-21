import { useQuery } from "@tanstack/react-query";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const CouponSlider = () => {
  const axiosSecure = useAxiosSecure();

  const { data: coupons = [], isLoading } = useQuery({
    queryKey: ["validCoupons"],
    queryFn: async () => {
      const res = await axiosSecure.get("/coupons");
      const today = new Date();
      return res.data.filter((c) => new Date(c.expiry) > today);
    },
  });

  if (isLoading) return <p className="text-center py-10">Loading Coupons...</p>;
  if (coupons.length === 0) return null;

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

      {/* Coupon Cards Swiper */}
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        centeredSlides={true}
        modules={[Autoplay, Pagination]}
        breakpoints={{
          768: { slidesPerView: 1 },
          1024: { slidesPerView: 1},
        }}
        className="pb-12"
      >
        {coupons.map((coupon) => (
          <SwiperSlide key={coupon._id}>
            <div className="flex justify-center">
              <div className="w-full max-w-md bg-gradient-to-br from-purple-700 to-indigo-800 text-white rounded-xl shadow-2xl p-6 flex flex-col text-center relative overflow-hidden border border-purple-600 transition-transform duration-300 hover:scale-105">
                {/* Badge */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                  Coupon Code
                </div>

                {/* Code and Description */}
                <div className="mt-6 mb-4">
                  <h3 className="text-3xl font-bold">{coupon.code}</h3>
                  <p className="text-gray-300 text-sm mt-2">
                    {coupon.description}
                  </p>
                </div>

                {/* Discount */}
                <div className="bg-white text-purple-800 text-3xl font-bold px-6 py-2 rounded-lg shadow-inner mb-2 mx-auto">
                  ${coupon.discount}
                </div>
                <p className="text-gray-300 text-sm mb-4">Discount Amount</p>

                {/* Expiry */}
                <p className="text-gray-300 font-semibold mb-6">
                  Expiry:{" "}
                  {new Date(coupon.expiry).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>

                {/* Footer */}
                <p className="text-gray-400 text-xs mt-auto">
                  Use this coupon to unlock amazing deals before it expires!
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
