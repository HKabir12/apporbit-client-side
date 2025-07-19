import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router"; // Ensure Link is from react-router-dom
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { motion } from "framer-motion"; // Import motion for animations

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();
  const axios = useAxiosSecure();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("/products/featured");
        // Sort cards based on timestamp (Latest products first)
        const sortedProducts = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setProducts(sortedProducts);
      } catch (err) {
        toast.error("Failed to load featured products");
      }
    };
    fetchProducts();
  }, [axios]);

  const handleVote = async (product) => {
    if (!user) {
      toast.error("Please login to vote.");
      return navigate("/login");
    }

    // Disable vote for product owner
    if (product.ownerEmail === user.email) {
      toast.error("You cannot vote for your own product.");
      return;
    }

    try {
      const res = await axios.patch(`/products/vote/${product._id}`, {
        voter: user.email,
      });

      if (res.data.modifiedCount > 0) {
        toast.success("Voted!");
        // Update the vote count in the state for immediate UI reflection
        setProducts((prev) =>
          prev.map((p) =>
            p._id === product._id ? { ...p, votes: (p.votes || 0) + 1 } : p
          )
        );
      } else {
        toast.error("Already voted!"); // User has already voted
      }
    } catch (error) {
      console.error("Voting failed:", error);
      toast.error("Voting failed");
    }
  };

  return (
    <section className="my-10 px-4">
      <section className="relative w-full py-20 px-4 overflow-hidden bg-black  items-center justify-center">
        {/* Background shape with gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-black rounded-[40px] md:rounded-[60px] lg:rounded-[80px] xl:rounded-[100px] transform rotate-[-2deg] scale-105"
          style={{
            clipPath:
              "polygon(0% 15%, 15% 0%, 100% 0%, 100% 85%, 85% 100%, 0% 100%)",
            background: "linear-gradient(135deg, #4A00B7 0%, #000000 100%)", // Deeper purple to black gradient
            transform: "skewY(-2deg)", // Slight skew for the shape
            width: "calc(100% - 40px)", // Adjust width to show some background
            height: "calc(100% - 40px)", // Adjust height
            top: "20px",
            left: "20px",
            zIndex: 0,
          }}
        ></div>

        {/* Content container */}
        <div className="relative z-10 text-center max-w-4xl mx-auto py-12 px-8 bg-gradient-to-br from-purple-800 to-indigo-900 rounded-3xl shadow-2xl border border-purple-700 backdrop-blur-sm mb-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300 mb-4 leading-tight">
            Featured Products
          </h2>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Uncover groundbreaking products designed to empower creativity and
            maximize productivity. From tech marvels to innovative tools,
            explore what the future has to offer.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
        </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.length === 0 ? (
          <p className="text-center col-span-full text-gray-600 dark:text-gray-400">
            No featured products found.
          </p>
        ) : (
          // Ensure at least 4 product cards are displayed if available, otherwise display all
          products.slice(0, Math.max(4, products.length)).map((product) => (
            <motion.div
              key={product._id}
              className="relative bg-zinc-900 text-white shadow-xl border border-zinc-700 p-6 rounded-xl flex flex-col"
              initial={{ opacity: 0, y: 50 }} // Initial animation state
              animate={{ opacity: 1, y: 0 }} // Animation to
              transition={{ duration: 0.5 }} // Animation duration
              whileHover={{
                scale: 1.03,
                boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.4)",
              }} // Hover effect
            >
              {/* Top section: Product Name (Link), Owner, and Avatar */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  {/* Product Name clickable to details page */}
                  <Link to={`/product/${product._id}`} className="block">
                    <h3 className="text-2xl font-bold text-purple-300 hover:text-purple-400 transition-colors cursor-pointer">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-400">
                    By {product.ownerName || "Unknown"}
                  </p>
                </div>
                {/* Owner Avatar */}
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-500 flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    // Fallback for broken images
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/400x200/374151/ffffff?text=No+Image";
                    }}
                  />
                </div>
              </div>

              {/* Tags */}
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

              {/* Description */}
              <p className="my-4 text-gray-300 flex-grow overflow-hidden text-ellipsis line-clamp-3">
                {product.description || "No description available"}
              </p>

              {/* Bottom section: Vote and Date */}
              <div className="flex justify-between items-center mt-4 flex-shrink-0">
                {/* Upvote Button */}
                <button
                  onClick={() => handleVote(product)}
                  className="flex items-center space-x-2 bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75"
                  disabled={!user || product.ownerEmail === user.email} // Disabled if not logged in or is owner
                >
                  <span className="text-lg">👍</span>
                  <span>{product.votes || 0}</span>
                </button>

                {/* Date */}
                <span className="text-xs  text-gray-500">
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
