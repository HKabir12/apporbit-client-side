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
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const [tags, setTags] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const mutation = useMutation({
    mutationFn: async (productData) => {
      const res = await axiosSecure.post("/products", productData);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire("Success", "Product added successfully!", "success");
      reset();
      setTags([]);
      qc.invalidateQueries({ queryKey: ["myProducts"] });
      navigate("/dashboard/my-products");
    },
    onError: (error) => {
      Swal.fire("Error", error?.response?.data?.error || "Failed to add product", "error");
    },
  });

  const handleDelete = (i) => setTags(tags.filter((_, index) => index !== i));
  const handleAddition = (tag) => setTags([...tags, tag]);

  const onSubmit = (data) => {
    const productData = {
      name: data.name,
      image: data.image,
      description: data.description,
      ownerName: user?.displayName,
      ownerEmail: user?.email,
      ownerImage: user?.photoURL,
      tags: tags.map((t) => t.text),
      externalLink: data.link,
      status: "pending",
      votes: 0,
      createdAt: new Date(),
    };
    mutation.mutate(productData);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-100 shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Product Name */}
        <div>
          <label className="label font-semibold">Product Name *</label>
          <input
            type="text"
            placeholder="Product Name"
            className="input input-bordered w-full"
            {...register("name", { required: true })}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">This field is required</p>}
        </div>

        {/* Product Image URL */}
        <div>
          <label className="label font-semibold">Product Image URL *</label>
          <input
            type="text"
            placeholder="Image URL"
            className="input input-bordered w-full"
            {...register("image", { required: true })}
          />
          {errors.image && <p className="text-red-500 text-sm mt-1">This field is required</p>}
        </div>

        {/* Description */}
        <div>
          <label className="label font-semibold">Description *</label>
          <textarea
            className="textarea textarea-bordered w-full"
            rows={4}
            placeholder="Product Description"
            {...register("description", { required: true })}
          />
          {errors.description && <p className="text-red-500 text-sm mt-1">This field is required</p>}
        </div>

        {/* Owner Info (Read-only) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="label font-semibold">Owner Name</label>
            <input className="input input-bordered w-full" value={user?.displayName} readOnly />
          </div>
          <div>
            <label className="label font-semibold">Owner Email</label>
            <input className="input input-bordered w-full" value={user?.email} readOnly />
          </div>
          <div>
            <label className="label font-semibold">Owner Image</label>
            <input className="input input-bordered w-full" value={user?.photoURL} readOnly />
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="label font-semibold">Tags</label>
          <ReactTagInput
            tags={tags}
            handleDelete={handleDelete}
            handleAddition={handleAddition}
            delimiters={delimiters}
            placeholder="Add a tag and press enter"
            classNames={{
              tagInputField: "input input-bordered w-full",
              tag: "badge badge-info text-white m-1 px-3 py-1",
              remove: "ml-2 cursor-pointer text-white",
            }}
          />
        </div>

        {/* External Link */}
        <div>
          <label className="label font-semibold">External Link</label>
          <input
            type="text"
            placeholder="Website / Landing Page URL"
            className="input input-bordered w-full"
            {...register("link")}
          />
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="btn btn-primary px-10"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
