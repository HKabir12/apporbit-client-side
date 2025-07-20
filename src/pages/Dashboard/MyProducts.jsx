import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { Link } from "react-router";
import { FaTrashAlt, FaEdit } from "react-icons/fa";
import Swal from "sweetalert2";

const MyProducts = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["myProducts", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/products?email=${user?.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axiosSecure.delete(`/products/${id}`);
      return res.data;
    },
    onSuccess: (_, id) => {
      queryClient.setQueryData(["myProducts", user?.email], (old) =>
        old.filter((p) => p._id !== id)
      );
      Swal.fire("Deleted!", "Your product has been deleted.", "success");
    },
    onError: () => {
      Swal.fire("Error", "Failed to delete product", "error");
    },
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  if (isLoading) return <div className="text-center py-10">Loading your products...</div>;
  if (isError) return <div className="text-center py-10 text-red-500">Failed to load products.</div>;

  return (
    <div className="overflow-x-auto max-w-7xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">My Products</h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products added yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full border rounded-lg shadow-sm">
            <thead className="bg-base-200">
              <tr>
                <th>#</th>
                <th>Product Name</th>
                <th>Votes</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={product._id} className="hover">
                  <td>{index + 1}</td>
                  <td>{product.name}</td>
                  <td>{product.votes || 0}</td>
                  <td>
                    <span
                      className={`badge ${
                        product.status === "accepted"
                          ? "badge-success"
                          : product.status === "rejected"
                          ? "badge-error"
                          : "badge-warning"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="flex gap-2 justify-center">
                    <Link
                      to={`/dashboard/update-product/${product._id}`}
                      className="btn btn-sm btn-info text-white"
                      title="Edit"
                    >
                      <FaEdit />
                    </Link>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="btn btn-sm btn-error text-white"
                      title="Delete"
                    >
                      <FaTrashAlt />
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

export default MyProducts;
