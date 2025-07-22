import { useForm } from "react-hook-form";
import { useState } from "react";
import { WithContext as ReactTagInput } from "react-tag-input";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";

const KeyCodes = {
  comma: 188,
  enter: 13,
};
const delimiters = [KeyCodes.comma, KeyCodes.enter];

const AddProduct = () => {
  const { user } = useAuth();
  // console.log("Owner:", user);
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [tags, setTags] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const mutation = useMutation({
    mutationFn: async (data) => {
      const res = await axiosSecure.post("/products", data);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Product added successfully!",
        customClass: {
          popup: "rounded-xl shadow-lg",
          title: "text-2xl font-bold",
          htmlContainer: "text-lg",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
        },
      });
      reset();
      setTags([]);
      queryClient.invalidateQueries({ queryKey: ["myProducts"] });
      navigate("/dashboard/my-products");
      console.log("Product added, navigating to my-products (mock)");
    },
    onError: (error) => {
      const errMsg = error?.response?.data?.error;

      if (error?.response?.status === 403 && errMsg?.includes("verify")) {
        Swal.fire({
          icon: "warning",
          title: "Verification Required",
          text: errMsg,
          showCancelButton: true,
          confirmButtonText: "Go to Profile",
          cancelButtonText: "Cancel",
          customClass: {
            popup: "rounded-xl shadow-lg",
            confirmButton:
              "bg-gradient-to-r from-purple-600 to-indigo-700 text-white px-6 py-2 rounded-lg",
            cancelButton: "bg-gray-500 text-white px-6 py-2 rounded-lg ml-2",
          },
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/dashboard/profile");
          }
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: errMsg || "Failed to add product",
        });
      }
    },
  });

  const onSubmit = (data) => {
    const newProduct = {
      name: data.name,
      image: data.image,
      description: data.description,
      ownerName: user?.displayName,
      ownerEmail: user?.email,

      ownerImage: user?.photoURL,
      tags: tags.map((tag) => tag.text),
      externalLink: data.externalLink,
      status: "pending",
      votes: 0,
      createdAt: new Date().toISOString(),
    };

    mutation.mutate(newProduct);
  };

  // console.log("User found in DB:", user);

  const handleDelete = (i) => {
    setTags(tags.filter((_, index) => index !== i));
  };

  const handleAddition = (tag) => {
    setTags([...tags, tag]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4 font-sans">
      <div className="max-w-3xl w-full mx-auto bg-gray-900 rounded-2xl shadow-2xl p-8 transform transition-all duration-300 hover:scale-[1.005]">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Add New Product
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name */}
          <div>
            <label
              htmlFor="productName"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              id="productName"
              type="text"
              {...register("name", { required: true })}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter product name"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">
                Product name is required
              </p>
            )}
          </div>

          {/* Image URL */}
          <div>
            <label
              htmlFor="imageUrl"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Image URL <span className="text-red-500">*</span>
            </label>
            <input
              id="imageUrl"
              type="url" // Use type="url" for image URLs
              {...register("image", { required: true })}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="e.g., https://example.com/product-image.jpg"
            />
            {errors.image && (
              <p className="text-red-400 text-sm mt-1">Image URL is required</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              {...register("description", { required: true })}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows="4"
              placeholder="Describe your product in detail"
            ></textarea>
            {errors.description && (
              <p className="text-red-400 text-sm mt-1">
                Product description is required
              </p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label
              htmlFor="tags"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Tags (Press Enter or comma to add)
            </label>
            <ReactTagInput
              tags={tags}
              handleDelete={handleDelete}
              handleAddition={handleAddition}
              delimiters={delimiters}
              placeholder="e.g., AI, productivity, design"
              classNames={{
                root: "relative", // Needed for proper positioning
                tagInputField:
                  "input input-bordered w-full !bg-gray-800 !border-gray-700 !text-white !placeholder-gray-500 focus:!outline-none focus:!ring-2 focus:!ring-purple-500",
                selected:
                  "flex flex-wrap gap-2 p-2 rounded-lg border border-gray-700 bg-gray-800",
                tag: "bg-purple-600 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1",
                remove: "ml-1 text-white hover:text-red-300 cursor-pointer",
              }}
            />
          </div>

          {/* External Link */}
          <div>
            <label
              htmlFor="externalLink"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              External Link
            </label>
            <input
              id="externalLink"
              type="url" // Use type="url" for links
              {...register("externalLink")}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="e.g., https://yourproduct.com"
            />
          </div>

          {/* Owner Info (Read-only) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Owner Name
              </label>
              <input
                value={user?.displayName || ""}
                className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-400 cursor-not-allowed"
                readOnly
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Owner Email
              </label>
              <input
                value={user?.email || ""}
                className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-400 cursor-not-allowed"
                readOnly
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Owner Image URL
              </label>
              <input
                value={user?.photoURL || ""}
                className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-400 cursor-not-allowed"
                readOnly
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center pt-4">
            <button
              className="px-10 py-3 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-0.5"
              type="submit"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Submitting..." : "Submit Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
