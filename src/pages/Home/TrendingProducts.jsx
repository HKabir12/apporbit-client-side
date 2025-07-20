import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import { Link } from 'react-router'; // use react-router-dom
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';

const TrendingProducts = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch trending products (top 6 by votes)
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['trending-products'],
    queryFn: async () => {
      const res = await axiosSecure.get('/products/trending');
      return res.data.products; // assuming { products: [...] } response
    },
  });

  // Mutation for voting
  const voteMutation = useMutation({
    mutationFn: (productId) =>
      axiosSecure.patch(`/products/vote/${productId}`, { userEmail: user.email }),
    onSuccess: () => {
      Swal.fire('Success', 'Vote recorded!', 'success');
      queryClient.invalidateQueries(['trending-products']);
    },
    onError: () => {
      Swal.fire('Error', 'Failed to vote.', 'error');
    },
  });

  // Mutation for reporting
  const reportMutation = useMutation({
    mutationFn: async ({ productId, reason }) =>
      axiosSecure.patch(`/products/report/${productId}`, {
        userEmail: user.email,
        reason,
      }),
    onSuccess: () => {
      Swal.fire('Success', 'Reported successfully!', 'success');
      queryClient.invalidateQueries(['trending-products']);
    },
    onError: () => {
      Swal.fire('Error', 'Failed to report.', 'error');
    },
  });

  const handleVote = (productId) => {
    if (!user) {
      Swal.fire('Login required', 'Please login to vote.', 'info');
      return;
    }
    voteMutation.mutate(productId);
  };

  const handleReport = async (productId) => {
    if (!user) {
      Swal.fire('Login required', 'Please login to report.', 'info');
      return;
    }
    const { value: reason } = await Swal.fire({
      title: 'Report Product',
      input: 'text',
      inputLabel: 'Reason',
      inputPlaceholder: 'Enter reason...',
      showCancelButton: true,
    });

    if (reason) {
      reportMutation.mutate({ productId, reason });
    }
  };

  if (isLoading) return <p className="text-center">Loading...</p>;

  return (
    <section className="my-10 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6">🔥 Trending Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length === 0 && <p>No trending products found.</p>}

        {products.map((product) => (
          <motion.div
            key={product._id}
            whileHover={{ scale: 1.02 }}
            className="card bg-base-100 shadow-xl border"
          >
            <figure>
              <img src={product.image} alt={product.name} className="h-48 w-full object-cover" />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-lg">{product.name}</h2>
              <p className="text-sm text-gray-600">{product.description}</p>

              <div className="flex gap-2 flex-wrap mt-2">
                {product.tags?.map((tag, i) => (
                  <span key={i} className="badge badge-secondary">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-xs mt-2">
                By: {product.ownerName} | Votes: {product.votes}
              </p>

              <div className="card-actions mt-4 justify-between">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleVote(product._id)}
                  disabled={
                    product.ownerEmail === user?.email || product.voters?.includes(user?.email)
                  }
                >
                  Upvote
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => handleReport(product._id)}>
                  Report
                </button>
              </div>

              <Link to={`/product/${product._id}`} className="btn btn-link mt-2 text-left px-0">
                View Details →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link to="/products">
          <button className="btn btn-accent btn-wide">Show All Products</button>
        </Link>
      </div>
    </section>
  );
};

export default TrendingProducts;
