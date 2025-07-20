// src/pages/Dashboard/Moderator/ReviewQueue.jsx

import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { Link } from "react-router";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const ReviewQueue = () => {
  const axiosSecure = useAxiosSecure();

  const { data: products = [], refetch, isLoading } = useQuery({
    queryKey: ["moderator-review-products"],
    queryFn: async () => {
      const res = await axiosSecure.get("/products");
      return res.data; // ✅ should be array
    },
  });

  const handleUpdateStatus = async (id, status) => {
    try {
      const result = await axiosSecure.patch(`/products/status/${id}`, { status });

      if (result.data.modifiedCount > 0) {
        MySwal.fire({
          icon: "success",
          title: `Product ${status === "accepted" ? "Accepted" : "Rejected"}!`,
          timer: 1500,
          showConfirmButton: false,
        });
        refetch();
      }
    } catch (error) {
      console.error("Status update error:", error);
      MySwal.fire("Error", "Failed to update status", "error");
    }
  };

  const handleMakeFeatured = async (id) => {
    try {
      const result = await axiosSecure.patch(`/products/featured/${id}`);

      if (result.data.modifiedCount > 0) {
        MySwal.fire({
          icon: "success",
          title: "Product marked as featured!",
          timer: 1500,
          showConfirmButton: false,
        });
        refetch();
      }
    } catch (error) {
      console.error("Make featured error:", error);
      MySwal.fire("Error", "Failed to mark as featured", "error");
    }
  };

  if (isLoading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="overflow-x-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">Product Review Queue</h2>
      <table className="table table-zebra w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Details</th>
            <th>Feature</th>
            <th>Accept</th>
            <th>Reject</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>
                <span
                  className={`badge ${
                    p.status === "pending"
                      ? "badge-warning"
                      : p.status === "accepted"
                      ? "badge-success"
                      : "badge-error"
                  }`}
                >
                  {p.status}
                </span>
              </td>
              <td>
                <Link to={`/product/${p._id}`} className="btn btn-xs btn-info">
                  View
                </Link>
              </td>
              <td>
                <button
                  className="btn btn-xs btn-warning"
                  onClick={() => handleMakeFeatured(p._id)}
                >
                  ⭐
                </button>
              </td>
              <td>
                <button
                  className="btn btn-xs btn-success"
                  disabled={p.status === "accepted"}
                  onClick={() => handleUpdateStatus(p._id, "accepted")}
                >
                  Accept
                </button>
              </td>
              <td>
                <button
                  className="btn btn-xs btn-error"
                  disabled={p.status === "rejected"}
                  onClick={() => handleUpdateStatus(p._id, "rejected")}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReviewQueue;
