import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { WithContext as ReactTagInput } from "react-tag-input";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import toast from "react-hot-toast";

const KeyCodes = {
  comma: 188,
  enter: 13,
};
const delimiters = [KeyCodes.comma, KeyCodes.enter];

const UpdateProduct = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      image: "",
      description: "",
      externalLink: "",
    },
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axiosSecure.get(`/products/${id}`);
        const product = res.data;

        // Reset form with loaded data
        reset({
          name: product.name || "",
          image: product.image || "",
          description: product.description || "",
          externalLink: product.externalLink || "",
        });

        // Set tags (converted for react-tag-input)
        const tagObjects = (product.tags || []).map((t) => ({ id: t, text: t }));
        setTags(tagObjects);
      } catch (err) {
        toast.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, axiosSecure, reset]);

  const handleDelete = (i) => {
    setTags(tags.filter((_, index) => index !== i));
  };

  const handleAddition = (tag) => {
    setTags([...tags, tag]);
  };

  const onSubmit = async (data) => {
    const updatedProduct = {
      ...data,
      tags: tags.map((tag) => tag.text),
    };

    try {
      await axiosSecure.put(`/products/${id}`, updatedProduct);
      toast.success("Product updated!");
      navigate("/dashboard/my-products");
    } catch (err) {
      toast.error("Update failed");
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading product...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-100 shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Update Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        <div>
          <label className="label font-semibold">Product Name *</label>
          <input
            type="text"
            className="input input-bordered w-full"
            {...register("name", { required: true })}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">This field is required</p>}
        </div>

        <div>
          <label className="label font-semibold">Image URL *</label>
          <input
            type="text"
            className="input input-bordered w-full"
            {...register("image", { required: true })}
          />
          {errors.image && <p className="text-red-500 text-sm mt-1">This field is required</p>}
        </div>

        <div>
          <label className="label font-semibold">Description *</label>
          <textarea
            rows="4"
            className="textarea textarea-bordered w-full"
            {...register("description", { required: true })}
          ></textarea>
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">This field is required</p>
          )}
        </div>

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
            className="input input-bordered w-full"
            {...register("externalLink")}
          />
        </div>

        <div className="text-center">
          <button className="btn btn-primary px-10">Update</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProduct;
