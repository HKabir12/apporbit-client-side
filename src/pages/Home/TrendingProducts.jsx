import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { FaArrowUp } from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const TrendingProducts = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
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
      const res = await axiosSecure.patch(`/products/upvote/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["trendingProducts"]);
    },
  });

  const handleUpvote = (product) => {
    if (!user) {
      return Swal.fire("Oops!", "Please log in to vote!", "warning");
    }

    if (user.email === product.ownerEmail) {
      return Swal.fire("Oops!", "You can't vote for your own product.", "info");
    }

    if (product.voters?.includes(user.email)) {
      return Swal.fire("Already Voted", "You have already voted!", "info");
    }

    upvoteMutation.mutate(product._id);
  };

  if (isLoading) {
    return (
      <div className="text-center py-10">Loading Trending Products...</div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">
        🔥 Trending Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="card bg-base-100 shadow-xl rounded-2xl"
          >
            <figure>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-t-2xl"
              />
            </figure>
            <div className="card-body space-y-2">
              <div className="flex items-center gap-3">
                <img
                  src={product.ownerImage}
                  alt={product.ownerName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{product.ownerName}</p>
                  <p className="text-sm text-gray-500">{product.ownerEmail}</p>
                </div>
              </div>

              <h3 className="text-xl font-bold mt-2">{product.name}</h3>
              <p className="text-sm">{product.description}</p>

              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, i) => (
                  <span key={i} className="badge badge-outline text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center mt-4">
                <a
                  href={product.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-blue-500"
                >
                  Visit Site
                </a>

                <button
                  onClick={() => handleUpvote(product)}
                  className="btn btn-sm btn-outline flex items-center gap-1"
                  disabled={
                    user?.email === product.ownerEmail ||
                    product.voters?.includes(user?.email)
                  }
                >
                  <FaArrowUp />
                  {product.votes}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link to="/products" className="btn btn-primary">
          Show All Products
        </Link>
      </div>
    </section>
  );
};

export default TrendingProducts;
