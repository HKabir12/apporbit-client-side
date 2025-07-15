import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { Link } from "react-router";
import { FaTrashAlt, FaEdit } from "react-icons/fa";

const MyProducts = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyProducts = async () => {
    try {
      const res = await axiosSecure.get(`/products?email=${user?.email}`);
      setProducts(res.data);
    } catch (err) {
      toast.error("Failed to load products",err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProducts();
  }, [user?.email]);

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this product?");
    if (!confirm) return;

    try {
      await axiosSecure.delete(`/products/${id}`);
      setProducts(products.filter((product) => product._id !== id));
      toast.success("Product deleted successfully");
    } catch (err) {
      toast.error("Failed to delete product",err);
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading your products...</div>;
  }

  return (
    <div className="overflow-x-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">My Products</h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products added yet.</p>
      ) : (
        <table className="table table-zebra w-full">
          <thead>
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
              <tr key={product._id}>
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
      )}
    </div>
  );
};

export default MyProducts;
