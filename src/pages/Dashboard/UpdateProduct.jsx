import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { WithContext as ReactTagInput } from "react-tag-input";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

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

        reset({
          name: product.name || "",
          image: product.image || "",
          description: product.description || "",
          externalLink: product.externalLink || "",
        });

        const tagObjects = (product.tags || []).map((t) => ({ id: t, text: t }));
        setTags(tagObjects);
      } catch (err) {
        Swal.fire("Error", "Failed to load product!", "error",err);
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
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You want to update this product!",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, update it!",
      });

      if (result.isConfirmed) {
        await axiosSecure.put(`/products/${id}`, updatedProduct);
        Swal.fire("Updated!", "Product has been updated.", "success");
        navigate("/dashboard/my-products");
      }
    } catch (err) {
      Swal.fire("Error", "Update failed!", "error",err);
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
