import React, { useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import axios from "axios";
import useAxios from "../../../hooks/useAxios";
import { UploadCloud } from "lucide-react";
import Swal from "sweetalert2";
const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  
  const { createUser, updateUserProfile } = useAuth();
  const [profilePic, setProfilePic] = useState("");
  const [uploading, setUploading] = useState(false);
  const axiosInstance = useAxios();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || "/";

  const onSubmit = (data) => {
    if (!profilePic) {
      Swal.fire({
        icon: "warning",
        title: "Profile picture required!",
        text: "Please upload a profile image before proceeding.",
      });
      return;
    }

    createUser(data.email, data.password)
      .then(async () => {
        const userInfo = {
          email: data.email,
          role: "user",
          created_at: new Date().toISOString(),
          last_log_in: new Date().toISOString(),
        };
        await axiosInstance.post("/users", userInfo);

        const userProfile = {
          displayName: data.name,
          photoURL: profilePic,
        };
        await updateUserProfile(userProfile);

        Swal.fire({
          icon: "success",
          title: "Registration Successful!",
          showConfirmButton: false,
          timer: 1500,
        });

        navigate(from);
      })
      .catch((error) => {
        console.error(error);
        Swal.fire({
          icon: "error",
          title: "Registration Failed!",
          text: error.message,
        });
      });
  };

  const handleImageUpload = async (e) => {
    const image = e.target.files[0];
    const formData = new FormData();
    formData.append("image", image);

    setUploading(true);
    const imagUploadUrl = `https://api.imgbb.com/1/upload?key=${
      import.meta.env.VITE_image_upload_key
    }`;

    try {
      const res = await axios.post(imagUploadUrl, formData);
      setProfilePic(res.data.data.url);
      Swal.fire({
        icon: "success",
        title: "Image Uploaded!",
        showConfirmButton: false,
        timer: 1200,
      });
    } catch (err) {
      console.error("Image upload failed", err);
      Swal.fire({
        icon: "error",
        title: "Upload Failed",
        text: "Something went wrong while uploading the image.",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-indigo-950 p-4 font-sans">
      <div className="bg-gray-900 w-full max-w-lg rounded-2xl shadow-2xl p-8 transform transition-all duration-300 hover:scale-[1.01]">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Create Your Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              {...register("name", { required: "Name is required" })}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Your full name"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Profile Picture */}
          <div>
            <label
              htmlFor="profilePic"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Profile Picture
            </label>
            <div className="relative flex items-center justify-center border border-dashed border-gray-600 rounded-lg p-4 cursor-pointer hover:border-purple-500 transition-colors duration-200">
              <input
                id="profilePic"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {profilePic ? (
                <div className="flex flex-col items-center">
                  <img
                    src={profilePic}
                    alt="Profile Preview"
                    className="w-24 h-24 rounded-full object-cover border-2 border-purple-500 shadow-lg"
                  />
                  <p className="text-sm text-gray-400 mt-2">
                    Image uploaded. Click to change.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center text-gray-500">
                  <UploadCloud size={48} className="mb-2" />
                  <p className="text-sm">Click or drag to upload image</p>
                  {uploading && (
                    <p className="text-sm text-purple-400 mt-1">Uploading...</p>
                  )}
                </div>
              )}
            </div>
            {!profilePic && !uploading && (
              <p className="text-red-400 text-sm mt-1">
                Profile picture is required.
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              {...register("email", { required: "Email is required" })}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-gray-300 text-sm font-medium mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold rounded-lg shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-0.5"
          >
            Register
          </button>

          <p className="text-center mt-4 text-gray-400 text-sm">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-semibold text-purple-500 hover:text-purple-400 transition-colors duration-200"
            >
              Login here
            </a>
          </p>
        </form>

        <div className="relative flex items-center py-5">
          <div className="flex-grow border-t border-gray-700"></div>
          <span className="flex-shrink mx-4 text-gray-500 text-sm">
            Or register with
          </span>
          <div className="flex-grow border-t border-gray-700"></div>
        </div>

        <SocialLogin />
      </div>
    </div>
  );
};

export default Register;
