import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router"; // Keeping react-router-dom imports
import Swal from "sweetalert2";
import { ThumbsUp } from "lucide-react"; // Using Lucide icon for upvote
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const TrendingProducts = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth(); // Get user and setUser for mock login
  const queryClient = useQueryClient();

  // Fetch top 6 products sorted by votes
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["trendingProducts"],
    queryFn: async () => {
      const res = await axiosSecure.get("/products/trending");
      return res.data;
    },
  });

  // Upvote mutation
  const upvoteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axiosSecure.patch(`/products/upvote/${id}`, {
        userEmail: user.email, // Pass user email for backend logic
      });
      return res.data;
    },
    onSuccess: (data, id) => {
      console.log(id);
      if (data.modifiedCount > 0) {
        queryClient.invalidateQueries(["trendingProducts"]);
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "You upvoted this product!",
          customClass: {
            popup: "rounded-xl shadow-lg bg-gray-900 text-white",
            title: "text-2xl font-bold text-green-400",
            htmlContainer: "text-lg text-gray-300",
            confirmButton:
              "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
          },
        });
      } else {
        Swal.fire({
          icon: "info",
          title: "Oops!",
          text: "You cannot upvote again or your own product!",
          customClass: {
            popup: "rounded-xl shadow-lg bg-gray-900 text-white",
            title: "text-2xl font-bold text-blue-400",
            htmlContainer: "text-lg text-gray-300",
            confirmButton:
              "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
          },
        });
      }
    },
    onError: (error) => {
      console.error("Upvote failed:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          "Upvote failed: " +
          (error.response?.data?.message || error.message || "Unknown error"),
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-red-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        },
      });
    },
  });

  const handleUpvote = (product) => {
    if (!user) {
      return Swal.fire({
        icon: "info",
        title: "Login Required",
        text: "Please log in to vote!",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-blue-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
    }

    if (user.email === product.ownerEmail) {
      return Swal.fire({
        icon: "info",
        title: "Oops!",
        text: "You can't vote for your own product.",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-blue-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
    }

    if (product.voters?.includes(user.email)) {
      return Swal.fire({
        icon: "info",
        title: "Already Voted",
        text: "You have already voted for this product!",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-blue-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
    }

    upvoteMutation.mutate(product._id);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 font-sans">
        <p className="text-xl">Loading Trending Products...</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-950 text-white font-sans py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          🔥 Trending Products
        </h2>

        {products.length === 0 ? (
          <p className="text-center text-lg text-gray-400 py-10">
            No trending products found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-gray-900 rounded-xl shadow-xl p-6 flex flex-col border border-gray-800 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <figure className="mb-4 rounded-lg overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-t-lg transition-transform duration-300 hover:scale-110"
                  />
                </figure>
                <div className="card-body flex-grow p-0 space-y-2">
                  {/* Owner Info */}
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={
                        product.ownerImage ||
                        "https://placehold.co/40x40/CCCCCC/FFFFFF?text=?"
                      }
                      alt={product.ownerName}
                      className="w-10 h-10 rounded-full object-cover border-2 border-purple-500"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        {product.ownerName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {product.ownerEmail}
                      </p>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-3">
                    {product.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {product.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-700 text-white text-xs font-semibold rounded-full shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-700">
                    <a
                      href={product.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-700 text-white font-semibold rounded-full shadow-md hover:from-blue-700 hover:to-cyan-800 transition duration-300"
                    >
                      Visit Site
                    </a>

                    <button
                      onClick={() => handleUpvote(product)}
                      className={`flex items-center gap-1 px-4 py-2 font-semibold rounded-full shadow-md transition duration-300 ${
                        user?.email &&
                        (user.email === product.ownerEmail ||
                          product.voters?.includes(user.email))
                          ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                          : "bg-gradient-to-r from-purple-600 to-indigo-700 text-white hover:from-purple-700 hover:to-indigo-800"
                      }`}
                      disabled={
                        user?.email &&
                        (user.email === product.ownerEmail ||
                          product.voters?.includes(user.email))
                      }
                    >
                      <ThumbsUp size={18} />
                      {product.votes}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold text-lg rounded-full shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-0.5"
          >
            Show All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
