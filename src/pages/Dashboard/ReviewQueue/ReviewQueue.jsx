import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router"; // Keeping react-router-dom imports
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { Eye, Star, CheckCircle, XCircle } from "lucide-react"; // Lucide icons
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const MySwal = withReactContent(Swal);

const ReviewQueue = () => {
  const axiosSecure = useAxiosSecure();

  // Fetch products for review
  const {
    data: products = [],
    refetch,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["moderator-review-products"],
    queryFn: async () => {
      const res = await axiosSecure.get("/products");
      // Ensure the data is an array
      return Array.isArray(res.data) ? res.data : res.data.products ?? [];
    },
  });

  const handleUpdateStatus = async (id, status) => {
    try {
      const result = await axiosSecure.patch(`/products/status/${id}`, {
        status,
      });

      if (result.data.modifiedCount > 0) {
        MySwal.fire({
          icon: "success",
          title: `Product ${status === "accepted" ? "Accepted" : "Rejected"}!`,
          timer: 1500,
          showConfirmButton: false,
          customClass: {
            popup: "rounded-xl shadow-lg bg-gray-900 text-white",
            title: "text-2xl font-bold text-green-400",
            htmlContainer: "text-lg text-gray-300",
          },
        });
        refetch();
      }
    } catch (error) {
      console.error("Status update error:", error);
      MySwal.fire({
        icon: "error",
        title: "Error!",
        text:
          "Failed to update status: " +
          (error.response?.data?.message || error.message || "Unknown error"),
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

  const handleMakeFeatured = async (id) => {
    try {
      const result = await axiosSecure.patch(`/products/featured/${id}`);

      if (result.data.modifiedCount > 0) {
        MySwal.fire({
          icon: "success",
          title: "Product marked as featured!",
          timer: 1500,
          showConfirmButton: false,
          customClass: {
            popup: "rounded-xl shadow-lg bg-gray-900 text-white",
            title: "text-2xl font-bold text-green-400",
            htmlContainer: "text-lg text-gray-300",
          },
        });
        refetch();
      }
    } catch (error) {
      console.error("Make featured error:", error);
      MySwal.fire({
        icon: "error",
        title: "Error!",
        text:
          "Failed to mark as featured: " +
          (error.response?.data?.message || error.message || "Unknown error"),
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

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 font-sans">
        <p className="text-xl">Loading products for review...</p>
      </div>
    );

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-red-500 font-sans">
        <p className="text-xl">
          Error loading products for review. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-900 rounded-2xl shadow-2xl font-sans text-gray-200">
      <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Product Review Queue
      </h2>

      {products.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-lg text-gray-400">
            No products currently awaiting review.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-gray-800 rounded-lg shadow-lg">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Product Name
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Details
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Feature
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Accept
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider"
                >
                  Reject
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {products.map((p) => (
                <tr
                  key={p._id}
                  className="hover:bg-gray-700 transition-colors duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">
                    {p.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        p.status === "pending"
                          ? "bg-yellow-600 text-white"
                          : p.status === "accepted"
                          ? "bg-green-600 text-white"
                          : "bg-red-600 text-white"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <Link
                      to={`/product/${p._id}`}
                      className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 shadow-md"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <button
                      className={`p-2 rounded-full text-white shadow-md transition-colors duration-200 ${
                        p.isFeatured
                          ? "bg-yellow-500 hover:bg-yellow-600"
                          : "bg-gray-600 hover:bg-gray-700"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                      onClick={() => handleMakeFeatured(p._id)}
                      disabled={p.isFeatured} // Disable if already featured
                      title={
                        p.isFeatured ? "Already Featured" : "Make Featured"
                      }
                    >
                      <Star
                        size={18}
                        fill={p.isFeatured ? "currentColor" : "none"}
                      />{" "}
                      {/* Fill star if featured */}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <button
                      className="p-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition-colors duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={p.status === "accepted"}
                      onClick={() => handleUpdateStatus(p._id, "accepted")}
                      title="Accept Product"
                    >
                      <CheckCircle size={18} />
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <button
                      className="p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={p.status === "rejected"}
                      onClick={() => handleUpdateStatus(p._id, "rejected")}
                      title="Reject Product"
                    >
                      <XCircle size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ReviewQueue;
