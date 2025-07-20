import { useParams } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { useContext } from "react";

import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import Navbar from "../../pages/shared/Navbar/Navbar";
import Footer from "../../pages/shared/Footer/Footer";

const ProductDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const qc = useQueryClient();

  // 1. Fetch Product
  const { data: product, isLoading: loadingProduct } = useQuery({
    queryKey: ["product", id],
    queryFn: () => axiosSecure.get(`/products/${id}`).then(res => res.data),
  });

  // 2. Fetch Reviews
  const { data: reviews = [], isLoading: loadingReviews } = useQuery({
    queryKey: ["reviews", id],
    queryFn: () => axiosSecure.get(`/reviews/${id}`).then(res => res.data),
  });

  // 3. Voting
  const voteMutation = useMutation({
    mutationFn: () => {
      if (!user) {
        Swal.fire("Login required", "Please login to vote.", "info");
        return;
      }
      return axiosSecure.patch(`/products/vote/${id}`, {
        voter: user.email,
      });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["product", id] }),
  });

  // 4. Report
  const reportMutation = useMutation({
    mutationFn: () => {
      if (!user) {
        Swal.fire("Login required", "Please login to report.", "info");
        return;
      }
      return axiosSecure.post("/reports", {
        productId: id,
        reporter: user.email,
      });
    },
    onSuccess: () => {
      Swal.fire("Reported!", "The admin will review this.", "success");
    },
  });

  // 5. Post Review
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data) => {
    if (!user) {
      return Swal.fire("Login required", "Please login to review.", "info");
    }

    const review = {
      ...data,
      productId: id,
      reviewer: user.email,
      reviewerName: user.displayName,
      reviewerImage: user.photoURL,
      createdAt: new Date(),
    };

    await axiosSecure.post("/reviews", review);
    Swal.fire("Success", "Your review has been posted.", "success");
    reset();
    qc.invalidateQueries({ queryKey: ["reviews", id] });
  };

  if (loadingProduct || !product) return <p className="text-center py-10">Loading...</p>;

  const alreadyVoted = user ? product.voters?.includes(user.email) : false;
  const isOwner = user ? user.email === product.ownerEmail : false;

  return (
    <div>
      < Navbar></Navbar>
    
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <img src={product.image} alt={product.name} className="w-full rounded-lg mb-4" />
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-600 mb-2">{product.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {product.tags?.map((tag, i) => (
            <span key={i} className="badge badge-info">{tag}</span>
          ))}
        </div>
        {product.externalLink && (
          <a
            href={product.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline mb-4 block"
          >
            Visit Site
          </a>
        )}

        <div className="flex items-center gap-4 mt-4">
          <button
            onClick={() => voteMutation.mutate()}
            disabled={alreadyVoted || isOwner}
            className="btn btn-outline btn-primary btn-sm"
          >
            👍 Upvote ({product.votes})
          </button>

          <button
            onClick={() => reportMutation.mutate()}
            disabled={isOwner}
            className="btn btn-outline btn-error btn-sm"
          >
            🚩 Report
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Reviews</h3>
        {loadingReviews ? (
          <p>Loading reviews...</p>
        ) : (
          <div className="space-y-4">
            {reviews.length === 0 && <p>No reviews yet.</p>}
            {reviews.map((r) => (
              <div key={r._id} className="p-4 bg-base-100 rounded-lg shadow">
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={r.reviewerImage}
                    alt="user"
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{r.reviewerName}</p>
                    <p className="text-sm text-gray-500">{r.rating} ★</p>
                  </div>
                </div>
                <p className="text-gray-700">{r.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Form */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Leave a Review</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("rating", { required: true })}
            type="number"
            placeholder="Rating (1-5)"
            min="1"
            max="5"
            className="input input-bordered w-full"
          />
          <textarea
            {...register("description", { required: true })}
            placeholder="Your review..."
            className="textarea textarea-bordered w-full"
            rows="4"
          ></textarea>
          <button type="submit" className="btn btn-primary">Submit Review</button>
        </form>
      </div>
    </div>
    <Footer></Footer>
    </div>
  );
};

export default ProductDetails;
