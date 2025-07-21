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

        const tagObjects = (product.tags || []).map((t) => ({
          id: t,
          text: t,
        }));
        setTags(tagObjects);
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Failed to load product: " + (err.message || "Unknown error"),
          customClass: {
            popup: "rounded-xl shadow-lg",
            title: "text-2xl font-bold",
            htmlContainer: "text-lg",
            confirmButton:
              "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
          },
        });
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
        customClass: {
          popup: "rounded-xl shadow-lg",
          title: "text-2xl font-bold",
          htmlContainer: "text-lg",
          confirmButton:
            "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
          cancelButton:
            "bg-gray-600 text-white rounded-lg px-6 py-2 hover:bg-gray-700",
        },
      });

      if (result.isConfirmed) {
        await axiosSecure.put(`/products/${id}`, updatedProduct);
        Swal.fire({
          icon: "success",
          title: "Updated!",
          text: "Product has been updated.",
          customClass: {
            popup: "rounded-xl shadow-lg",
            title: "text-2xl font-bold",
            htmlContainer: "text-lg",
            confirmButton:
              "bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-lg px-6 py-2 hover:from-purple-700 hover:to-indigo-800",
          },
        });
        navigate("/dashboard/my-products");
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text:
          "Update failed: " +
          (err.response?.data?.error || err.message || "Unknown error"),
        customClass: {
          popup: "rounded-xl shadow-lg",
          title: "text-2xl font-bold",
          htmlContainer: "text-lg",
          confirmButton:
            "bg-red-600 text-white rounded-lg px-6 py-2 hover:bg-red-700",
        },
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-400 font-sans">
        <p className="text-xl">Loading product details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4 font-sans">
      <div className="max-w-3xl w-full mx-auto bg-gray-900 rounded-2xl shadow-2xl p-8 transform transition-all duration-300 hover:scale-[1.005]">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Update Product
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Product Name */}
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
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              {...register("name", { required: true })}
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
              type="url"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              {...register("image", { required: true })}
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
              rows="4"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              {...register("description", { required: true })}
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
              placeholder="Add a tag and press enter"
              classNames={{
                root: "relative",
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
              type="url"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              {...register("externalLink")}
              placeholder="e.g., https://yourproduct.com"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center pt-4">
            <button
              className="px-10 py-3 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-0.5"
              type="submit"
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;
