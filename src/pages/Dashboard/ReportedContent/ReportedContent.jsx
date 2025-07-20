import { Link } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const ReportedContent = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: reportedProducts = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["reported-products"],
    queryFn: async () => {
      const res = await axiosSecure.get("/products/reported");
      return res.data;
    },
  });

  const handleDelete = async (id) => {
    const res = await Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the product.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (res.isConfirmed) {
      try {
        await axiosSecure.delete(`/products/${id}`);
        await Swal.fire("Deleted!", "Product has been removed.", "success");
        refetch();
      } catch (err) {
        Swal.fire("Error", "Something went wrong.", "error",err);
      }
    }
  };
  if (isLoading) return <p className="text-center">Loading...</p>;
  return (
    <div className="overflow-x-auto p-4">
      <h2 className="text-2xl font-bold mb-4">🚨 Reported Products</h2>
      <table className="table w-full">
        <thead>
          <tr className="bg-base-200 text-base font-medium text-left">
            <th>Name</th>
            <th>Reports</th>
            <th>Details</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {reportedProducts.length > 0 ? (
            reportedProducts.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>
                  <ul className="list-disc ml-4 text-sm">
                    {product.reports?.map((r, idx) => (
                      <li key={idx}>
                        <span className="font-semibold">Reason:</span>{" "}
                        {r.reason || "No reason"}
                      </li>
                    ))}
                  </ul>
                </td>
                <td>
                  <Link
                    to={`/product/${product._id}`}
                    className="btn btn-xs btn-info"
                  >
                    View
                  </Link>
                </td>
                <td>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="btn btn-xs btn-error"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="text-center py-4">
                No reported products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ReportedContent;
