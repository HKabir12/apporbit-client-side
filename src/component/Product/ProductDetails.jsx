import React, { useContext } from "react";
import { useParams } from "react-router"; // Keeping react-router-dom imports
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { ThumbsUp, Flag, Star, Send } from "lucide-react"; // Lucide icons for consistency
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import AuthProvider from "../../context/AuthContext/AuthProvider";
import Navbar from "../../pages/shared/Navbar/Navbar";
import Footer from "../../pages/shared/Footer/Footer";
const MySwal = withReactContent(Swal);
const ProductDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  // const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const qc = useQueryClient();

  // 1. Fetch Product
  const { data: product, isLoading: loadingProduct } = useQuery({
    queryKey: ["product", id],
    queryFn: () => axiosSecure.get(`/products/${id}`).then((res) => res.data),
  });

  // 2. Fetch Reviews
  const { data: reviews = [], isLoading: loadingReviews } = useQuery({
    queryKey: ["reviews", id],
    queryFn: () => axiosSecure.get(`/reviews/${id}`).then((res) => res.data),
  });

  // 3. Voting
  const voteMutation = useMutation({
    mutationFn: () => {
      if (!user) {
        MySwal.fire({
          icon: "info",
          title: "Login Required",
          text: "Please login to vote.",
          customClass: {
            popup: "rounded-xl shadow-lg bg-gray-900 text-white",
            title: "text-2xl font-bold text-blue-400",
            htmlContainer: "text-lg text-gray-300",
            confirmButton:
              "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
          },
        });
        return Promise.reject("Login required"); // Reject the mutation
      }
      return axiosSecure.patch(`/products/vote/${id}`, {
        voter: user.email,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["product", id] });
      MySwal.fire({
        icon: "success",
        title: "Voted!",
        text: "Your vote has been recorded.",
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-green-400",
          htmlContainer: "text-lg text-gray-300",
        },
      });
    },
    onError: (error) => {
      MySwal.fire({
        icon: "error",
        title: "Voting Failed",
        text:
          error.response?.data?.message ||
          "You might have already voted or an error occurred.",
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

  // 4. Report
  const reportMutation = useMutation({
    mutationFn: () => {
      if (!user) {
        MySwal.fire({
          icon: "info",
          title: "Login Required",
          text: "Please login to report.",
          customClass: {
            popup: "rounded-xl shadow-lg bg-gray-900 text-white",
            title: "text-2xl font-bold text-blue-400",
            htmlContainer: "text-lg text-gray-300",
            confirmButton:
              "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
          },
        });
        return Promise.reject("Login required");
      }
      return axiosSecure.post("/reports", {
        productId: id,
        reporter: user.email,
      });
    },
    onSuccess: () => {
      MySwal.fire({
        icon: "success",
        title: "Reported!",
        text: "The admin will review this product.",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-green-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
    },
    onError: (error) => {
      MySwal.fire({
        icon: "error",
        title: "Report Failed",
        text: error.response?.data?.message || "Failed to report product.",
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

  // 5. Post Review
  const { register, handleSubmit, reset: resetReviewForm } = useForm();
  const onSubmitReview = async (data) => {
    if (!user) {
      return MySwal.fire({
        icon: "info",
        title: "Login Required",
        text: "Please login to post a review.",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-blue-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
    }

    const review = {
      ...data,
      productId: id,
      reviewer: user.email,
      reviewerName: user.displayName,
      reviewerImage: user.photoURL,
      createdAt: new Date().toISOString(), // Store as ISO string
    };

    try {
      await axiosSecure.post("/reviews", review);
      MySwal.fire({
        icon: "success",
        title: "Success!",
        text: "Your review has been posted.",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-green-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
      resetReviewForm();
      qc.invalidateQueries({ queryKey: ["reviews", id] });
    } catch (error) {
      MySwal.fire({
        icon: "error",
        title: "Review Failed",
        text: error.response?.data?.message || "Failed to post review.",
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

  if (loadingProduct)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 font-sans">
        <p className="text-xl">Loading product details...</p>
      </div>
    );

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-red-500 font-sans">
        <p className="text-xl">Product not found.</p>
      </div>
    );

  const alreadyVoted = user ? product.voters?.includes(user.email) : false;
  const isOwner = user ? user.email === product.ownerEmail : false;

  return (
    <AuthProvider>
      {" "}
      {/* Wrap with AuthProvider for mock context */}
      <div className="min-h-screen bg-gray-950 text-white font-sans">
        <Navbar />

        <div className="max-w-5xl mx-auto p-6 lg:p-10 mt-8 mb-12">
          {/* Product Details Card */}
          <div className="bg-gray-900 shadow-2xl rounded-2xl p-6 md:p-8 border border-gray-800">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto max-h-96 object-cover rounded-lg mb-6 shadow-md"
            />

            <h2 className="text-4xl font-extrabold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              {product.name}
            </h2>
            <p className="text-gray-300 text-lg mb-4 leading-relaxed">
              {product.description}
            </p>

            {/* Owner Info */}
            {product.ownerName && (
              <div className="flex items-center gap-3 mb-5">
                <img
                  src={
                    product.ownerImage ||
                    "https://placehold.co/40x40/CCCCCC/FFFFFF?text=?"
                  }
                  alt={product.ownerName}
                  className="w-10 h-10 rounded-full object-cover border-2 border-purple-500"
                />
                <span className="text-md font-medium text-gray-400">
                  Developed by{" "}
                  <span className="text-white">{product.ownerName}</span>
                </span>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags?.map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-1 bg-purple-700 text-white text-sm font-semibold rounded-full shadow-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* External Link */}
            {product.externalLink && (
              <a
                href={product.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-700 text-white font-bold rounded-lg shadow-lg hover:from-blue-700 hover:to-cyan-800 transition duration-300 transform hover:-translate-y-0.5 mb-6"
              >
                Visit Product Site
              </a>
            )}

            {/* Actions: Upvote & Report */}
            <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-gray-800">
              <button
                onClick={() => voteMutation.mutate()}
                disabled={alreadyVoted || isOwner || voteMutation.isPending}
                className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-full shadow-lg transition duration-300 ${
                  alreadyVoted || isOwner
                    ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-purple-600 to-indigo-700 text-white hover:from-purple-700 hover:to-indigo-800"
                }`}
              >
                <ThumbsUp size={20} />
                {voteMutation.isPending
                  ? "Voting..."
                  : `Upvote (${product.votes})`}
              </button>

              <button
                onClick={() => reportMutation.mutate()}
                disabled={isOwner || reportMutation.isPending}
                className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-full shadow-lg transition duration-300 ${
                  isOwner
                    ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                    : "bg-red-600 text-white hover:bg-red-700"
                }`}
              >
                <Flag size={20} />
                {reportMutation.isPending ? "Reporting..." : "Report Product"}
              </button>
            </div>
          </div>

          {/* Review Form */}
          <div className="mt-12 bg-gray-900 shadow-2xl rounded-2xl p-6 md:p-8 border border-gray-800">
            <h3 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
              Leave a Review
            </h3>
            <form onSubmit={handleSubmit(onSubmitReview)} className="space-y-5">
              <div>
                <label
                  htmlFor="rating"
                  className="block text-gray-300 text-sm font-medium mb-2"
                >
                  Rating (1-5 Stars)
                </label>
                <input
                  id="rating"
                  {...register("rating", { required: true, min: 1, max: 5 })}
                  type="number"
                  placeholder="e.g., 4"
                  min="1"
                  max="5"
                  className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label
                  htmlFor="reviewDescription"
                  className="block text-gray-300 text-sm font-medium mb-2"
                >
                  Your Review
                </label>
                <textarea
                  id="reviewDescription"
                  {...register("description", { required: true })}
                  placeholder="Share your thoughts on this product..."
                  className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="5"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!user} // Disable if not logged in
              >
                <Send size={20} className="inline-block mr-2" /> Submit Review
              </button>
              {!user && (
                <p className="text-center text-gray-400 text-sm mt-2">
                  Log in to leave a review.
                </p>
              )}
            </form>
          </div>
          {/* Reviews Section */}
          <div className="mt-12 bg-gray-900 shadow-2xl rounded-2xl p-6 md:p-8 border border-gray-800">
            <h3 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-300">
              Reviews ({reviews.length})
            </h3>
            {loadingReviews ? (
              <p className="text-gray-400 text-center">Loading reviews...</p>
            ) : (
              <div className="space-y-6">
                {reviews.length === 0 && (
                  <p className="text-gray-400 text-center">
                    No reviews yet. Be the first to leave one!
                  </p>
                )}
                {reviews.map((r) => (
                  <div
                    key={r._id}
                    className="p-5 bg-gray-800 rounded-lg shadow-md border border-gray-700"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <img
                        src={
                          r.reviewerImage ||
                          "https://placehold.co/40x40/CCCCCC/FFFFFF?text=?"
                        }
                        alt={r.reviewerName}
                        className="w-10 h-10 rounded-full object-cover border-2 border-indigo-500"
                      />
                      <div>
                        <p className="font-semibold text-white text-lg">
                          {r.reviewerName}
                        </p>
                        <div className="flex items-center text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              fill={i < r.rating ? "currentColor" : "none"}
                              stroke="currentColor"
                            />
                          ))}
                          <span className="ml-2 text-sm text-gray-400">
                            ({r.rating} / 5)
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {r.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-2 text-right">
                      Reviewed on: {new Date(r.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default ProductDetails;
