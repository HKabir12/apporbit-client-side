import React from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import useAuth from "../../../hooks/useAuth"; // Custom hook for auth (must handle signIn)

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { signIn } = useAuth(); // Custom hook to call Firebase signInWithEmailAndPassword
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const onSubmit = async (data) => {
    try {
      const result = await signIn(data.email, data.password);
      console.log(" Login success", result.user);
      navigate(from, { replace: true });
    } catch (error) {
      console.error(" Login failed", error.message);
    }
  };

  return (
    <div className=" flex items-center justify-center px-4">
      <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center mb-4">Please Login</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <label className="label">Email</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="input input-bordered w-full"
              placeholder="Email"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}

            <label className="label mt-2">Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className="input input-bordered w-full"
              placeholder="Password"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}

            <div className="text-right mt-1">
              <a href="#" className="link link-hover text-sm">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-4">
              Login
            </button>
          </form>

          <p className="text-center mt-4 text-sm">
            New to this website?{" "}
            <Link to="/register" className="link link-primary">
              Register
            </Link>
          </p>

          <div className="divider">OR</div>

          <SocialLogin />
        </div>
      </div>
    </div>
  );
};

export default Login;
