import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const Products = () => {
  const [search, setSearch] = useState("");
  const { user } = useAuth();
  const axios = useAxiosSecure();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["acceptedProducts"],
    queryFn: () => axios.get("/products/accepted").then((res) => res.data),
  });

  const voteMutation = useMutation({
    mutationFn: (id) => axios.patch(`/products/vote/${id}`, { voter: user.email }),
    onSuccess: () => {
      Swal.fire("Voted!", "Your vote has been counted.", "success");
      qc.invalidateQueries({ queryKey: ["acceptedProducts"] });
    },
    onError: (err) => {
      Swal.fire("Oops", err.response?.data?.error || "Can't vote", "error");
    },
  });

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <input
        type="text"
        placeholder="Search products..."
        className="input input-bordered w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <p className="text-center col-span-full">No products found.</p>
        ) : (
          filtered.map((p) => (
            <div
              key={p._id}
              className="bg-base-100 shadow rounded-lg overflow-hidden"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 space-y-2">
                <Link
                  to={`/product/${p._id}`}
                  className="text-xl font-semibold text-primary hover:underline"
                >
                  {p.name}
                </Link>
                <div className="flex flex-wrap gap-1 text-xs">
                  {p.tags?.map((tag, idx) => (
                    <span key={idx} className="badge badge-outline">
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => {
                    if (!user) return navigate("/login");
                    if (p.ownerEmail === user.email)
                      return Swal.fire(
                        "Oops",
                        "Can't vote own product",
                        "error"
                      );
                    voteMutation.mutate(p._id);
                  }}
                  className="btn btn-sm btn-outline"
                  disabled={!user || p.ownerEmail === user.email}
                >
                  👍 {p.votes}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Products;
