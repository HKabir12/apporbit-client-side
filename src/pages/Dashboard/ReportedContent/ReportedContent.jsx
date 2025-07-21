import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router"; // Keeping react-router-dom imports
import Swal from "sweetalert2";
import { Eye, Trash2 } from "lucide-react"; // Using Lucide icons for actions
import useAxiosSecure from "../../../hooks/useAxiosSecure";

// Placeholder hooks for demonstration purposes


const ReportedContent = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Fetch reported products
  const {
    data: reportedProducts = [], // fallback to empty array
    isLoading,
    error,
  } = useQuery({
    queryKey: ["reportedProducts"],
    queryFn: async () => {
      const res = await axiosSecure.get("/products/reported/all");
      console.log("API Response:", res.data);
      // Ensure the data is an array, handle cases where API might return an object with a 'products' key
      return Array.isArray(res.data) ? res.data : res.data.products ?? [];
    },
  });

  // View product details
  const handleViewDetails = (id) => {
    navigate(`/product/${id}`);
  };

  // Delete product
  const handleDelete = (id, productName) => {
    Swal.fire({
      title: `Delete "${productName}"?`,
      text: "This action cannot be undone and will permanently remove the product.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33", // Red for delete
      cancelButtonColor: "#6B7280", // Gray for cancel
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      customClass: {
        popup: 'rounded-xl shadow-lg bg-gray-900 text-white',
        title: 'text-2xl font-bold text-red-400',
        htmlContainer: 'text-lg text-gray-300',
        confirmButton: 'bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700',
        cancelButton: 'bg-gray-600 text-white rounded-lg px-6 py-2 hover:bg-gray-700',
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/products/reported/${id}`);
          queryClient.invalidateQueries(["reportedProducts"]);
          Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Product deleted successfully.",
            customClass: {
              popup: 'rounded-xl shadow-lg bg-gray-900 text-white',
              title: 'text-2xl font-bold text-green-400',
              htmlContainer: 'text-lg text-gray-300',
              confirmButton: 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800',
            }
          });
        } catch (error) {
          Swal.fire({
            icon: "error",
            title: "Error!",
            text: "Failed to delete the product: " + (error.response?.data?.message || error.message || "Unknown error"),
            customClass: {
              popup: 'rounded-xl shadow-lg bg-gray-900 text-white',
              title: 'text-2xl font-bold text-red-400',
              htmlContainer: 'text-lg text-gray-300',
              confirmButton: 'bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700',
            }
          });
          console.error("Delete failed:", error.response || error.message);
        }
      }
    });
  };

  // Loading or error states
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 font-sans">
        <p className="text-xl">Loading reported products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-red-500 font-sans">
        <p className="text-xl">Error loading reported products. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-900 rounded-2xl shadow-2xl font-sans text-gray-200">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-600">
        Reported Products
      </h1>

      {reportedProducts.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-lg text-gray-400">No reported products found. Everything looks clean!</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-gray-800 rounded-lg shadow-lg">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Product Name
                </th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
                  View Details
                </th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Delete
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {reportedProducts.map((product) => (
                <tr key={product._id} className="hover:bg-gray-700 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <button
                      onClick={() => handleViewDetails(product._id)}
                      className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 shadow-md"
                      title="View Details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <button
                      onClick={() => handleDelete(product._id, product.name)}
                      className="p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors duration-200 shadow-md"
                      title="Delete Product"
                    >
                      <Trash2 size={18} />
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

export default ReportedContent;
