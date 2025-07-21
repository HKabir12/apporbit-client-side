import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { Edit, Trash2, PlusCircle } from "lucide-react"; // Lucide icons
import useAxiosSecure from "../../../hooks/useAxiosSecure";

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
      Swal.fire({
        icon: "success",
        title: "Added!",
        text: "Coupon added successfully.",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-green-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
    },
    onError: (error) => {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text:
          "Failed to add coupon: " +
          (error.response?.data?.message || error.message || "Unknown error"),
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-red-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        },
      });
    },
  });

  const updateCoupon = useMutation({
    mutationFn: ({ id, data }) => axiosSecure.patch(`/coupons/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["coupons"]);
      reset();
      setEditingCoupon(null);
      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Coupon updated successfully.",
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-green-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
    },
    onError: (error) => {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text:
          "Failed to update coupon: " +
          (error.response?.data?.message || error.message || "Unknown error"),
        customClass: {
          popup: "rounded-xl shadow-lg bg-gray-900 text-white",
          title: "text-2xl font-bold text-red-400",
          htmlContainer: "text-lg text-gray-300",
          confirmButton:
            "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        },
      });
    },
  });

  const deleteCoupon = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6B7280",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      customClass: {
        popup: "rounded-xl shadow-lg bg-gray-900 text-white",
        title: "text-2xl font-bold text-red-400",
        htmlContainer: "text-lg text-gray-300",
        confirmButton:
          "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        cancelButton:
          "bg-gray-600 text-white rounded-lg px-6 py-2 hover:bg-gray-700",
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/coupons/${id}`);
          queryClient.invalidateQueries(["coupons"]);
          Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Coupon deleted successfully.",
            customClass: {
              popup: "rounded-xl shadow-lg bg-gray-900 text-white",
              title: "text-2xl font-bold text-green-400",
              htmlContainer: "text-lg text-gray-300",
              confirmButton:
                "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
            },
          });
        } catch (error) {
          Swal.fire({
            icon: "error",
            title: "Error!",
            text:
              "Failed to delete coupon: " +
              (error.response?.data?.message ||
                error.message ||
                "Unknown error"),
            customClass: {
              popup: "rounded-xl shadow-lg bg-gray-900 text-white",
              title: "text-2xl font-bold text-red-400",
              htmlContainer: "text-lg text-gray-300",
              confirmButton:
                "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
            },
          });
        }
      }
    });
  };

  const onSubmit = (data) => {
    // Ensure discount is a number
    data.discount = Number(data.discount);
    if (editingCoupon) {
      updateCoupon.mutate({ id: editingCoupon._id, data });
    } else {
      addCoupon.mutate(data);
    }
  };

  const handleEdit = (coupon) => {
    setEditingCoupon(coupon);
    setValue("code", coupon.code);
    // Format date for input type="date" (YYYY-MM-DD)
    setValue("expiry", coupon.expiry ? coupon.expiry.slice(0, 10) : "");
    setValue("description", coupon.description);
    setValue("discount", coupon.discount);
  };

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 font-sans">
        <p className="text-xl">Loading coupons...</p>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-900 rounded-2xl shadow-2xl font-sans text-gray-200">
      <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        🏷️ Manage Coupons
      </h2>

      {/* Coupon Add/Edit Form */}
      <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-8 max-w-xl mx-auto">
        <h3 className="text-2xl font-bold mb-5 text-center text-white">
          {editingCoupon ? "Edit Coupon" : "Add New Coupon"}
        </h3>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* Coupon Code */}
          <div>
            <label
              htmlFor="code"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Coupon Code
            </label>
            <input
              id="code"
              {...register("code", { required: true })}
              placeholder="e.g., SUMMER20"
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Expiry Date */}
          <div>
            <label
              htmlFor="expiry"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Expiry Date
            </label>
            <input
              id="expiry"
              {...register("expiry", { required: true })}
              type="date"
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label
              htmlFor="description"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              {...register("description", { required: true })}
              placeholder="Short description of the coupon"
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows="2"
              required
            ></textarea>
          </div>

          {/* Discount */}
          <div>
            <label
              htmlFor="discount"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Discount (%)
            </label>
            <input
              id="discount"
              {...register("discount", { required: true, min: 0, max: 100 })}
              type="number"
              placeholder="e.g., 10, 25, 50"
              className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 flex justify-center mt-4">
            <button
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              type="submit"
              disabled={addCoupon.isPending || updateCoupon.isPending}
            >
              {editingCoupon ? "Update Coupon" : "Add Coupon"}
            </button>
          </div>
        </form>
      </div>

      {/* Coupon List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coupon) => (
          <div
            key={coupon._id}
            className="bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col justify-between border border-gray-700 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div>
              <h3 className="font-bold text-2xl text-white mb-2">
                {coupon.code}
              </h3>
              <p className="text-gray-300 text-sm mb-3">{coupon.description}</p>
              <p className="text-lg font-semibold text-green-400 mb-2">
                Discount: {coupon.discount}%
              </p>
              <p className="text-gray-400 text-xs">
                Expires:{" "}
                {new Date(coupon.expiry).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                className="flex-1 px-4 py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
                onClick={() => handleEdit(coupon)}
              >
                <Edit size={18} /> Edit
              </button>
              <button
                className="flex-1 px-4 py-2 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
                onClick={() => deleteCoupon(coupon._id)}
              >
                <Trash2 size={18} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCoupons;
