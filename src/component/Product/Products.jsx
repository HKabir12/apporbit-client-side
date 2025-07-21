import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import Swal from "sweetalert2";
import { Copy, ThumbsUp, Flag } from "lucide-react";
import { Link } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Navbar from "../../pages/shared/Navbar/Navbar";
import Footer from "../../pages/shared/Footer/Footer";
import useAuth from "../../hooks/useAuth";

const Products = () => {
  const { user } = useAuth();
  // console.log("User email:", user?.email);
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
      Swal.fire("Error", "You must be logged in to upvote", "error");
      return;
    }
    try {
      const res = await axiosSecure.patch(`/products/upvote/${productId}`, {
        userEmail: user.email,
      });

      if (res.data.modifiedCount > 0) {
        Swal.fire("Success!", "You upvoted this product!", "success");
        refetch();
      } else {
        Swal.fire(
          "Oops!",
          "You cannot upvote again or your own product!",
          "error"
        );
      }
    } catch (err) {
      Swal.fire("Error", "Upvote failed", "error", err);
    }
  };

  const handleReport = async (productId) => {
    if (!user?.email) {
      Swal.fire("Error", "You must be logged in to report", "error");
      return;
    }

    const { value: reason } = await Swal.fire({
      title: "Report Product",
      input: "text",
      inputLabel: "Reason",
      inputPlaceholder: "Enter your reason",
      showCancelButton: true,
    });

    if (reason) {
      try {
        const res = await axiosSecure.patch(`/products/report/${productId}`, {
          userEmail: user.email,
          reason,
        });

        if (res.data.modifiedCount > 0) {
          Swal.fire("Reported!", "Product reported successfully", "success");
        }
      } catch (err) {
        console.error(err);
        Swal.fire("Error", "Failed to report", "error");
      }
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    refetch();
  };

  if (isLoading) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div>
      <Navbar></Navbar>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">Explore Products</h2>

        <form onSubmit={handleSearch} className="mb-6">
          <input
            type="text"
            placeholder="Search by tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input input-bordered w-full max-w-sm"
          />
          <button type="submit" className="btn btn-primary ml-2">
            Search
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.products?.map((product) => (
            <div key={product._id} className="card bg-base-100 shadow-xl">
              <figure>
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 w-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">
                  <Link
                    to={`/product/${product._id}`}
                    className="hover:underline"
                  >
                    {product.name}
                  </Link>
                </h2>
                <p className="text-sm">{product.description}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {product.tags.map((tag, i) => (
                    <span key={i} className="badge badge-outline">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleUpvote(product._id)}
                      className="btn btn-sm btn-outline"
                      disabled={
                        product.ownerEmail ===
                          localStorage.getItem("userEmail") ||
                        product.voters?.includes(
                          localStorage.getItem("userEmail")
                        )
                      }
                    >
                      <ThumbsUp size={16} />
                      {product.votes}
                    </button>
                    <button
                      onClick={() => handleReport(product._id)}
                      className="btn btn-sm btn-error btn-outline"
                    >
                      <Flag size={16} />
                    </button>
                  </div>
                  <a
                    href={product.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className="link link-primary"
                  >
                    Visit
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8">
          <div className="join">
            {[...Array(totalPages).keys()].map((n) => (
              <button
                key={n + 1}
                className={`join-item btn ${
                  page === n + 1 ? "btn-active" : ""
                }`}
                onClick={() => setPage(n + 1)}
              >
                {n + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Products;
