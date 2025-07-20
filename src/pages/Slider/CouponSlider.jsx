import { useQuery } from "@tanstack/react-query";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { Copy } from "lucide-react"; // Optional: lucide icon for button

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

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`Copied: ${code}`);
  };

  if (isLoading) return <p>Loading Coupons...</p>;
  if (coupons.length === 0) return null;

  return (
    <section className="my-10">
      <h2 className="text-2xl font-bold mb-4 text-center">
        🎉 Active Coupon Offers
      </h2>
      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Autoplay, Pagination]}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {coupons.map((coupon) => (
          <SwiperSlide key={coupon._id}>
            <div className="card bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-xl p-5 h-full flex flex-col justify-between">
              <div className="mb-2">
                <h3 className="text-xl font-bold flex items-center justify-between">
                  Code: {coupon.code}
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="btn btn-xs btn-outline text-white border-white ml-2"
                    title="Copy Code"
                  >
                    <Copy size={16} />
                  </button>
                </h3>
                <p className="mb-1">{coupon.description}</p>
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
