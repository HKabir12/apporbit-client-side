import { useForm } from "react-hook-form";
import { useState } from "react";
import { WithContext as ReactTagInput } from "react-tag-input";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const KeyCodes = {
  comma: 188,
  enter: 13,
};

const delimiters = [KeyCodes.comma, KeyCodes.enter];

const AddProduct = () => {
  const { user } = useAuth(); // from context
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [tags, setTags] = useState([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleDelete = (i) => {
    setTags(tags.filter((tag, index) => index !== i));
  };

  const handleAddition = (tag) => {
    setTags([...tags, tag]);
  };

  const onSubmit = async (data) => {
    try {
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

      await axiosSecure.post("/products", productData);
      toast.success("Product added successfully!");
      reset();
      setTags([]);
      navigate("/dashboard/my-products");
    } catch (error) {
      toast.error("Failed to add product!",error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-100 shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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

        <div>
          <label className="label font-semibold">Description *</label>
          <textarea
            className="textarea textarea-bordered w-full"
            rows={4}
            placeholder="Product Description"
            {...register("description", { required: true })}
          ></textarea>
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">This field is required</p>
          )}
        </div>

        {/* Read-only Owner Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="label font-semibold">Owner Name</label>
            <input
              type="text"
              className="input input-bordered w-full"
              value={user?.displayName}
              readOnly
            />
          </div>
          <div>
            <label className="label font-semibold">Owner Email</label>
            <input
              type="email"
              className="input input-bordered w-full"
              value={user?.email}
              readOnly
            />
          </div>
          <div>
            <label className="label font-semibold">Owner Image</label>
            <input
              type="text"
              className="input input-bordered w-full"
              value={user?.photoURL}
              readOnly
            />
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

        <div>
          <label className="label font-semibold">External Link</label>
          <input
            type="text"
            placeholder="Website / Landing Page URL"
            className="input input-bordered w-full"
            {...register("link")}
          />
        </div>

        <div className="text-center">
          <button className="btn btn-primary px-10">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
