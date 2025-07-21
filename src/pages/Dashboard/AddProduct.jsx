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
      Swal.fire("Success", "Product added successfully!", "success");
      reset();
      setTags([]);
      queryClient.invalidateQueries({ queryKey: ["myProducts"] });
      navigate("/dashboard/my-products");
    },
    onError: (error) => {
      Swal.fire("Error", error?.response?.data?.error || "Failed to add product", "error");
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
      tags: tags.map((tag) => tag.text), // convert to array of strings
      externalLink: data.externalLink,
      status: "pending",
      votes: 0,
      createdAt: new Date(),
    };

    mutation.mutate(newProduct);
  };

  const handleDelete = (i) => {
    setTags(tags.filter((_, index) => index !== i));
  };

  const handleAddition = (tag) => {
    setTags([...tags, tag]);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-100 shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name */}
        <div>
          <label className="label font-semibold">Product Name *</label>
          <input
            type="text"
            {...register("name", { required: true })}
            className="input input-bordered w-full"
            placeholder="Enter product name"
          />
          {errors.name && <p className="text-red-500">This field is required</p>}
        </div>

        {/* Image */}
        <div>
          <label className="label font-semibold">Image URL *</label>
          <input
            type="text"
            {...register("image", { required: true })}
            className="input input-bordered w-full"
            placeholder="Enter image URL"
          />
          {errors.image && <p className="text-red-500">This field is required</p>}
        </div>

        {/* Description */}
        <div>
          <label className="label font-semibold">Description *</label>
          <textarea
            {...register("description", { required: true })}
            className="textarea textarea-bordered w-full"
            rows="4"
            placeholder="Describe your product"
          ></textarea>
          {errors.description && <p className="text-red-500">This field is required</p>}
        </div>

        {/* Tags */}
        <div>
          <label className="label font-semibold">Tags</label>
          <ReactTagInput
            tags={tags}
            handleDelete={handleDelete}
            handleAddition={handleAddition}
            delimiters={delimiters}
            placeholder="Press enter or comma to add a tag"
            classNames={{
              tagInputField: "input input-bordered w-full",
              tag: "badge badge-info px-3 py-2 m-1",
              remove: "ml-2 text-white",
            }}
          />
        </div>

        {/* External Link */}
        <div>
          <label className="label font-semibold">External Link</label>
          <input
            type="text"
            {...register("externalLink")}
            className="input input-bordered w-full"
            placeholder="Product website or demo URL"
          />
        </div>

        {/* Owner Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input value={user?.displayName} className="input input-bordered w-full" readOnly />
          <input value={user?.email} className="input input-bordered w-full" readOnly />
          <input value={user?.photoURL} className="input input-bordered w-full" readOnly />
        </div>

        {/* Submit */}
        <div className="text-center">
          <button className="btn btn-primary px-10" type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Submitting..." : "Submit Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
