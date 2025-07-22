import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Copy } from "lucide-react";
import "swiper/css";
import "swiper/css/autoplay";
import toast from "react-hot-toast";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const HomeUser = () => {
  const axiosPublic = useAxiosSecure();

  const { data: featured = [] } = useQuery({
    queryKey: ["featured"],
    queryFn: async () => {
      const res = await axiosPublic.get("/products/featured");
      return res.data;
    },
  });

  const { data: coupons = [] } = useQuery({
    queryKey: ["coupons"],
    queryFn: async () => {
      const res = await axiosPublic.get("/coupons/home");
      return res.data;
    },
  });

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    toast.success("Coupon copied!");
  };

  return (
    <div>
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to AppOrbit
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Discover & promote top-notch products!
        </p>
        <Link
          to="/products"
          className="btn btn-outline text-white border-white"
        >
          Explore Products
        </Link>
      </section>
      <section className="py-16 px-4 lg:px-16">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">
          🌟 Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product) => (
            <div
              key={product._id}
              className="card bg-white dark:bg-gray-800 shadow-lg rounded-xl p-4 transition hover:shadow-xl"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                {product.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 my-2">
                {product.tags?.slice(0, 3).join(", ")}
              </p>
              <Link
                to={`/product/${product._id}`}
                className="btn btn-sm mt-3 bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 lg:px-16 bg-gray-100 dark:bg-gray-900">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
          🔥 Trending Coupons
        </h2>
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
                <div className="mb-2">
                  <h3 className="text-xl font-bold flex items-center justify-between">
                    Code: {coupon.code}
                    <button
                      onClick={() => handleCopy(coupon.code)}
                      className="btn btn-xs btn-outline text-white border-white ml-2"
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
      <section className="py-16 px-4 lg:px-16 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
        <h2 className="text-3xl font-bold text-center mb-10">
          🚀 How AppOrbit Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card bg-base-200 dark:bg-gray-700 p-6 rounded-xl text-center">
            <h3 className="text-xl font-bold mb-2">1. Discover Products</h3>
            <p>Explore innovative tools and apps posted by the community.</p>
          </div>
          <div className="card bg-base-200 dark:bg-gray-700 p-6 rounded-xl text-center">
            <h3 className="text-xl font-bold mb-2">2. Vote & Review</h3>
            <p>
              Upvote your favorites and share your experience by writing
              reviews.
            </p>
          </div>
          <div className="card bg-base-200 dark:bg-gray-700 p-6 rounded-xl text-center">
            <h3 className="text-xl font-bold mb-2">3. Save with Coupons</h3>
            <p>
              Get exclusive discounts on top products using verified coupons.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 lg:px-16 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <h2 className="text-3xl font-bold text-center mb-10">
          💬 What Our Users Say
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white text-gray-800 rounded-xl p-5 shadow-md">
            <p>
              “AppOrbit helped me launch my product to hundreds of users in
              days!”
            </p>
            <h4 className="font-bold mt-4">— Jannat, Indie Developer</h4>
          </div>
          <div className="bg-white text-gray-800 rounded-xl p-5 shadow-md">
            <p>
              “The upvote system and review feedback helped improve my SaaS
              immensely.”
            </p>
            <h4 className="font-bold mt-4">— Rafiq, SaaS Founder</h4>
          </div>
          <div className="bg-white text-gray-800 rounded-xl p-5 shadow-md">
            <p>“I saved over $100 using AppOrbit coupons. Love this!”</p>
            <h4 className="font-bold mt-4">— Meem, Student</h4>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeUser;
