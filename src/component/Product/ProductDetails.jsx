import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import StarRating from "react-star-ratings";

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const axios = useAxiosSecure();
  const navigate = useNavigate();
  const qc = useQueryClient();

  // ✅ Fetch product
  const {
    data: product,
    isLoading: pLoading,
    error: pError,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const { data } = await axios.get(`/products/${id}`);
      return data;
    },
  });

  // ✅ Fetch reviews
  const {
    data: reviews = [],
    isLoading: rLoading,
    error: rError,
  } = useQuery({
    queryKey: ["reviews", id],
    queryFn: async () => {
      const { data } = await axios.get(`/reviews`, {
        params: { productId: id },
      });
      return data;
    },
  });

  // ✅ Review form
  const { register, handleSubmit, reset } = useForm();

  // ✅ Upvote product
  const upvoteMutation = useMutation({
    mutationFn: () =>
      axios.patch(`/products/vote/${id}`, { voter: user.email }),
    onSuccess: () => {
      Swal.fire("Voted!", "Your vote has been counted.", "success");
      qc.invalidateQueries({ queryKey: ["product", id] });
    },
    onError: (err) => {
      Swal.fire("Oops!", err.response?.data?.error || "Can't vote", "error");
    },
  });

  // ✅ Report product
  const reportMutation = useMutation({
    mutationFn: () =>
      axios.post("/reports", { productId: id, reporter: user.email }),
    onSuccess: () =>
      Swal.fire("Reported!", "The admin will review.", "success"),
    onError: () => Swal.fire("Error", "Could not report.", "error"),
  });

  // ✅ Post review
  const reviewMutation = useMutation({
    mutationFn: (review) => axios.post("/reviews", review),
    onSuccess: () => {
      Swal.fire("Thanks!", "Review added.", "success");
      qc.invalidateQueries({ queryKey: ["reviews", id] });
      reset();
    },
    onError: () => Swal.fire("Oops!", "Could not post review.", "error"),
  });

  const onReviewSubmit = (data) => {
    if (!user) return navigate("/login");
    const review = {
      productId: id,
      reviewerEmail: user.email,
      reviewerName: user.displayName,
      reviewerImage: user.photoURL,
      description: data.description,
      rating: Number(data.rating),
    };
    reviewMutation.mutate(review);
  };

  if (pLoading || rLoading)
    return <div className="text-center py-10">Loading...</div>;
  if (pError || !product)
    return (
      <div className="text-center text-red-500 py-10">Product not found.</div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Product Details */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover rounded-md"
        />
        <h1 className="text-3xl font-bold mt-4">{product.name}</h1>
        <div className="flex flex-wrap gap-2 mt-2">
          {product.tags?.map((tag, idx) => (
            <span key={idx} className="badge badge-outline">
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-4">{product.description}</p>
        {product.externalLink && (
          <a
            href={product.externalLink}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline mt-2 inline-block"
          >
            Learn more
          </a>
        )}
        <div className="flex items-center gap-4 mt-4">
          <button
            onClick={() => {
              if (!user) return navigate("/login");
              if (product.ownerEmail === user.email)
                return Swal.fire(
                  "Oops",
                  "Cannot vote your own product.",
                  "error"
                );
              upvoteMutation.mutate();
            }}
            className="btn btn-sm btn-primary"
            disabled={!user || product.ownerEmail === user.email}
          >
            👍 {product.votes}
          </button>
          <button
            onClick={() =>
              user ? reportMutation.mutate() : navigate("/login")
            }
            className="btn btn-sm btn-error"
          >
            🚩 Report
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Reviews</h2>
        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="bg-base-100 p-4 rounded-lg shadow">
              <div className="flex items-center gap-4 mb-2">
                <img
                  src={r.reviewerImage}
                  alt={r.reviewerName}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-semibold">{r.reviewerName}</p>
                  <StarRating
                    rating={r.rating}
                    starRatedColor="gold"
                    numberOfStars={5}
                    name="rating"
                    starDimension="18px"
                  />
                </div>
              </div>
              <p>{r.description}</p>
            </div>
          ))
        )}
      </div>

      {/* Submit Review */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Leave a Review</h2>
        <form onSubmit={handleSubmit(onReviewSubmit)} className="space-y-4">
          <input
            type="text"
            value={user?.displayName || ""}
            readOnly
            className="input input-bordered w-full"
          />
          <input
            type="text"
            value={user?.photoURL || ""}
            readOnly
            className="input input-bordered w-full"
          />
          <textarea
            {...register("description", { required: true })}
            placeholder="Your review"
            className="textarea textarea-bordered w-full"
          />
          <select
            {...register("rating", { required: true })}
            className="select select-bordered w-full"
          >
            <option value="">Select Rating</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={reviewMutation.isLoading}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductDetails;
