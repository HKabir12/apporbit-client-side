import { Link, useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { motion } from "framer-motion";

const FeaturedProducts = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // ✅ Fetch featured products with TanStack Query
  const { data: products = [], isLoading, isError } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const res = await axiosSecure.get("/products/featured");
      return res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
  });

  // ✅ Mutation for voting
  const voteMutation = useMutation({
    mutationFn: async (productId) => {
      return axiosSecure.patch(`/products/vote/${productId}`, {
        voter: user.email,
      });
    },
    onSuccess: (data, variables) => {
      if (data.data.modifiedCount > 0) {
        toast.success("Voted!");
        queryClient.invalidateQueries({ queryKey: ["featured-products"] });
      } else {
        toast.error("Already voted!");
      }
    },
    onError: () => {
      toast.error("Voting failed.");
    },
  });

  const handleVote = (product) => {
    if (!user) {
      toast.error("Please login to vote.");
      return navigate("/login");
    }

    if (product.ownerEmail === user.email) {
      toast.error("You cannot vote for your own product.");
      return;
    }

    voteMutation.mutate(product._id);
  };

  // 🔄 Loading/Error states
  if (isLoading) {
    return <div className="text-center py-10 text-xl">Loading featured products...</div>;
  }

  if (isError) {
    return <div className="text-center text-red-500 py-10">Error loading products.</div>;
  }

  return (
    <section className="my-10 px-4">
      <section className="relative w-full py-20 px-4 overflow-hidden bg-black items-center justify-center rounded-xl">
        <div
          className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-black rounded-[80px]"
          style={{
            clipPath: "polygon(0% 15%, 15% 0%, 100% 0%, 100% 85%, 85% 100%, 0% 100%)",
            background: "linear-gradient(135deg, #4A00B7 0%, #000000 100%)",
            transform: "skewY(-2deg)",
            width: "calc(100% - 40px)",
            height: "calc(100% - 40px)",
            top: "20px",
            left: "20px",
            zIndex: 0,
          }}
        ></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto py-12 px-8 bg-gradient-to-br from-purple-800 to-indigo-900 rounded-3xl shadow-2xl border border-purple-700 backdrop-blur-sm mb-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300 mb-4 leading-tight">
            Featured Products
          </h2>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Uncover groundbreaking products designed to empower creativity and
            maximize productivity.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.length === 0 ? (
            <p className="text-center col-span-full text-gray-600 dark:text-gray-400">
              No featured products found.
            </p>
          ) : (
            products
              .slice(0, Math.max(4, products.length))
              .map((product) => (
                <motion.div
                  key={product._id}
                  className="relative bg-zinc-900 text-white shadow-xl border border-zinc-700 p-6 rounded-xl flex flex-col"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.4)",
                  }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <Link to={`/product/${product._id}`} className="block">
                        <h3 className="text-2xl font-bold text-purple-300 hover:text-purple-400 transition-colors cursor-pointer">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-400">
                        By {product.ownerName || "Unknown"}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-500 flex-shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://placehold.co/400x200/374151/ffffff?text=No+Image";
                        }}
                      />
                    </div>
                  </div>

                  {product.tags && product.tags.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-2 flex-shrink-0">
                      {product.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-purple-800 text-purple-100 text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="my-4 text-gray-300 flex-grow overflow-hidden text-ellipsis line-clamp-3">
                    {product.description || "No description available"}
                  </p>

                  <div className="flex justify-between items-center mt-4 flex-shrink-0">
                    <button
                      onClick={() => handleVote(product)}
                      className="flex items-center space-x-2 bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75"
                      disabled={!user || product.ownerEmail === user.email}
                    >
                      <span className="text-lg">👍</span>
                      <span>{product.votes || 0}</span>
                    </button>

                    <span className="text-xs text-gray-500">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </motion.div>
              ))
          )}
        </div>
      </section>
    </section>
  );
};

export default FeaturedProducts;
