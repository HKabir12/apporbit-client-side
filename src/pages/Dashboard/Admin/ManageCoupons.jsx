import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { useState } from "react";

const ManageCoupons = () => {
  const { register, handleSubmit, reset, setValue } = useForm();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [editingCoupon, setEditingCoupon] = useState(null);

  const { data: coupons = [], isLoading } = useQuery({
    queryKey: ["coupons"],
    queryFn: async () => (await axiosSecure.get("/coupons")).data,
  });

  const addCoupon = useMutation({
    mutationFn: (data) => axiosSecure.post("/coupons", data),
    onSuccess: () => {
      queryClient.invalidateQueries(["coupons"]);
      reset();
      Swal.fire("Added!", "Coupon added successfully.", "success");
    },
  });

  const updateCoupon = useMutation({
    mutationFn: ({ id, data }) => axiosSecure.patch(`/coupons/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["coupons"]);
      reset();
      setEditingCoupon(null);
      Swal.fire("Updated!", "Coupon updated successfully.", "success");
    },
  });

  const deleteCoupon = (id) => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/coupons/${id}`).then(() => {
          queryClient.invalidateQueries(["coupons"]);
          Swal.fire("Deleted!", "Coupon deleted successfully.", "success");
        });
      }
    });
  };

  const onSubmit = (data) => {
    if (editingCoupon) {
      updateCoupon.mutate({ id: editingCoupon._id, data });
    } else {
      addCoupon.mutate(data);
    }
  };

  const handleEdit = (coupon) => {
    setEditingCoupon(coupon);
    setValue("code", coupon.code);
    setValue("expiry", coupon.expiry.slice(0, 10)); // format for input type="date"
    setValue("description", coupon.description);
    setValue("discount", coupon.discount);
  };

  if (isLoading) return <p>Loading coupons...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">🏷️ Manage Coupons</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-3 mb-6 max-w-md"
      >
        <input
          {...register("code")}
          placeholder="Coupon Code"
          className="input input-bordered"
          required
        />
        <input
          {...register("expiry")}
          type="date"
          className="input input-bordered"
          required
        />
        <input
          {...register("description")}
          placeholder="Description"
          className="input input-bordered"
          required
        />
        <input
          {...register("discount")}
          type="number"
          placeholder="Discount %"
          className="input input-bordered"
          required
          min={0}
          max={100}
        />
        <button className="btn btn-success">
          {editingCoupon ? "Update Coupon" : "Add Coupon"}
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coupons.map((coupon) => (
          <div key={coupon._id} className="card shadow p-4 bg-base-100">
            <h3 className="font-bold text-lg">Code: {coupon.code}</h3>
            <p>
              Expires:{" "}
              {new Date(coupon.expiry).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
            <p>{coupon.description}</p>
            <p>Discount: {coupon.discount}%</p>
            <div className="flex gap-2 mt-2">
              <button
                className="btn btn-sm btn-info"
                onClick={() => handleEdit(coupon)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-error"
                onClick={() => deleteCoupon(coupon._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCoupons;
