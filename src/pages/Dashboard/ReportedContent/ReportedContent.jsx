import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ReportedContent = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Fetch reported products
  const {
    data: reportedProducts = [], // ✅ fallback to empty array
    isLoading,
    error,
  } = useQuery({
    queryKey: ["reportedProducts"],
    queryFn: async () => {
      const res = await axiosSecure.get("/products/reported/all");
      console.log("API Response:", res.data); // ✅ Debugging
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
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/products/reported/${id}`);
          queryClient.invalidateQueries(["reportedProducts"]);
          Swal.fire("Deleted!", "Product deleted successfully.", "success");
        } catch (error) {
          Swal.fire("Error!", "Failed to delete the product.", "error");
          console.error("Delete failed:", error.response || error.message);
        }
      }
    });
  };

  // Loading or error states
  if (isLoading) {
    return <div className="text-center mt-10">Loading reported products...</div>;
  }

  if (error) {
    return (
      <div className="text-center mt-10 text-red-500">
        Error loading reported products.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Reported Products</h1>

      {reportedProducts.length === 0 ? (
        <p>No reported products found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>View Details</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {reportedProducts.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>
                    <button
                      onClick={() => handleViewDetails(product._id)}
                      className="btn btn-sm btn-info"
                    >
                      View Details
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(product._id, product.name)}
                      className="btn btn-sm btn-error"
                    >
                      Delete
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
