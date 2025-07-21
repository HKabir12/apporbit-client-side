import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { ThumbsUp, Flag, Search } from "lucide-react"; // Added Search icon
import { Link } from "react-router"; // Keeping react-router-dom imports
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Navbar from "../../pages/shared/Navbar/Navbar";
import Footer from "../../pages/shared/Footer/Footer";
import useAuth from "../../hooks/useAuth";
import React from "react"; // Import React

const Products = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["products", page, search],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/products/accepted?page=${page}&limit=6&search=${search}`
      );
      return res.data;
    },
  });

  const totalPages = Math.ceil((data?.total || 0) / 6);

  const handleUpvote = async (productId) => {
    if (!user?.email) {
      Swal.fire({
        icon: "error",
        title: "Login Required",
        text: "You must be logged in to upvote.",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-red-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        },
      });
      return;
    }
    try {
      const res = await axiosSecure.patch(`/products/upvote/${productId}`, {
        userEmail: user.email,
      });

      if (res.data.modifiedCount > 0) {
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
        refetch();
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops!",
          text: "You cannot upvote again or your own product!",
          customClass: {
            popup: "rounded-xl shadow-lg bg-gray-900 text-white",
            title: "text-2xl font-bold text-red-400",
            htmlContainer: "text-lg text-gray-300",
            confirmButton:
              "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
          },
        });
      }
    } catch (err) {
      console.error("Upvote failed:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          "Upvote failed: " +
          (err.response?.data?.message || err.message || "Unknown error"),
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-red-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        },
      });
    }
  };

  const handleReport = async (productId) => {
    if (!user?.email) {
      Swal.fire({
        icon: "error",
        title: "Login Required",
        text: "You must be logged in to report.",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-red-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        },
      });
      return;
    }

    const { value: reason } = await Swal.fire({
      title: "Report Product",
      input: "text",
      inputLabel: "Reason for reporting:",
      inputPlaceholder: "e.g., Spam, inappropriate content, broken link",
      showCancelButton: true,
      confirmButtonText: "Submit Report",
      cancelButtonText: "Cancel",
      customClass: {
        popup: "rounded-xl shadow-lg bg-gray-900 text-white",
        title: "text-2xl font-bold text-yellow-400",
        input:
          "bg-gray-800 border border-gray-700 text-white placeholder-gray-500",
        inputLabel: "text-gray-300",
        confirmButton:
          "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        cancelButton:
          "bg-gray-600 text-white rounded-lg px-6 py-2 hover:bg-gray-700",
      },
    });

    if (reason) {
      try {
        const res = await axiosSecure.patch(`/products/report/${productId}`, {
          userEmail: user.email,
          reason,
        });

        if (res.data.modifiedCount > 0) {
          Swal.fire({
            icon: "success",
            title: "Reported!",
            text: "Product reported successfully. Our team will review it.",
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
            title: "Already Reported",
            text: "You have already reported this product.",
            customClass: {
              popup: "rounded-xl shadow-lg bg-gray-900 text-white",
              title: "text-2xl font-bold text-blue-400",
              htmlContainer: "text-lg text-gray-300",
              confirmButton:
                "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
            },
          });
        }
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text:
            "Failed to report product: " +
            (err.response?.data?.message || err.message || "Unknown error"),
          customClass: {
            popup: "rounded-xl shadow-lg bg-gray-900 text-white",
            title: "text-2xl font-bold text-red-400",
            htmlContainer: "text-lg text-gray-300",
            confirmButton:
              "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
          },
        });
      }
    }
  };

  const handleSearchSubmit = (e) => {
    // Renamed from handleSearch to avoid conflict with state
    e.preventDefault();
    setPage(1); // Reset to first page on new search
    refetch(); // Trigger refetch with new search term
  };

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 font-sans">
        <p className="text-xl">Loading products...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Explore Products
        </h2>

        {/* Search Form */}
        <form
          onSubmit={handleSearchSubmit}
          className="mb-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <div className="relative w-full sm:max-w-md">
            <input
              type="text"
              placeholder="Search by tag or name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-3 pl-10 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold rounded-lg shadow-md hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-0.5"
          >
            Search
          </button>
        </form>

        {/* Products Grid */}
        {data?.products?.length === 0 ? (
          <p className="text-center text-lg text-gray-400 py-10">
            No products found matching your criteria.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data?.products?.map((product) => (
              <div
                key={product._id}
                className="bg-gray-900 rounded-xl shadow-xl p-6 flex flex-col border border-gray-800 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <figure className="mb-4 rounded-lg overflow-hidden">
                  <img
                    src={
                      product.imageUrl ||
                      product.image ||
                      "https://placehold.co/300x200/4A00B0/FFFFFF?text=Product"
                    }
                    alt={product.name}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                  />
                </figure>
                <div className="flex-grow">
                  <h2 className="text-2xl font-bold mb-2 text-white">
                    <Link
                      to={`/product/${product._id}`}
                      className="hover:text-purple-400 transition-colors duration-200"
                    >
                      {product.name}
                    </Link>
                  </h2>
                  <p className="text-sm text-gray-400 mb-3 line-clamp-3">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2 mb-4">
                    {product.tags?.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-700 text-white text-xs font-semibold rounded-full shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-700">
                  <div className="flex items-center gap-3">
                    {/* Upvote Button */}
                    <button
                      onClick={() => handleUpvote(product._id)}
                      className={`flex items-center gap-1 px-4 py-2 font-semibold rounded-full shadow-md transition duration-300 ${
                        user?.email &&
                        (product.ownerEmail === user.email ||
                          product.voters?.includes(user.email))
                          ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                          : "bg-gradient-to-r from-purple-600 to-indigo-700 text-white hover:from-purple-700 hover:to-indigo-800"
                      }`}
                      disabled={
                        user?.email &&
                        (product.ownerEmail === user.email ||
                          product.voters?.includes(user.email))
                      }
                    >
                      <ThumbsUp size={18} /> {product.votes}
                    </button>
                    {/* Report Button */}
                    <button
                      onClick={() => handleReport(product._id)}
                      className={`p-2 rounded-full shadow-md transition duration-300 ${
                        user?.email && product.ownerEmail === user.email
                          ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                          : "bg-red-600 text-white hover:bg-red-700"
                      }`}
                      disabled={
                        user?.email && product.ownerEmail === user.email
                      }
                      title="Report Product"
                    >
                      <Flag size={18} />
                    </button>
                  </div>
                  <a
                    href={product.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-700 text-white font-semibold rounded-full shadow-md hover:from-blue-700 hover:to-cyan-800 transition duration-300"
                  >
                    Visit
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-12">
            <div className="join rounded-full shadow-lg overflow-hidden">
              {[...Array(totalPages).keys()].map((n) => (
                <button
                  key={n + 1}
                  className={`join-item px-5 py-3 text-lg font-semibold transition-all duration-300 ${
                    page === n + 1
                      ? "bg-gradient-to-r from-purple-600 to-indigo-700 text-white"
                      : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`}
                  onClick={() => setPage(n + 1)}
                >
                  {n + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Products;
