import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link, useNavigate } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { createUser, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const [firebaseError, setFirebaseError] = useState('');

  const onSubmit = async (data) => {
    setFirebaseError('');

    try {
      const result = await createUser(data.email, data.password);
      console.log(result.user);

      await updateUserProfile(data.name, data.photoURL);
      console.log('✅ Profile updated');

      navigate('/'); // redirect after successful registration
    } catch (error) {
      console.error('❌ Firebase Error:', error.message);
      setFirebaseError(error.message);
    }
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center">Create Account</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
          {/* Name Field */}
          <label className="label">Name</label>
          <input
            type="text"
            {...register('name', { required: true })}
            className="input input-bordered w-full"
            placeholder="Your Name"
          />
          {errors.name && <p className="text-red-500">Name is required</p>}

          {/* Photo URL Field */}
          <label className="label">Photo URL</label>
          <input
            type="text"
            {...register('photoURL')}
            className="input input-bordered w-full"
            placeholder="Photo URL (optional)"
          />

          {/* Email Field */}
          <label className="label">Email</label>
          <input
            type="email"
            {...register('email', { required: true })}
            className="input input-bordered w-full"
            placeholder="Email"
          />
          {errors.email && <p className="text-red-500">Email is required</p>}

          {/* Password Field */}
          <label className="label">Password</label>
          <input
            type="password"
            {...register('password', { required: true, minLength: 6 })}
            className="input input-bordered w-full"
            placeholder="Password"
          />
          {errors.password?.type === 'required' && (
            <p className="text-red-500">Password is required</p>
          )}
          {errors.password?.type === 'minLength' && (
            <p className="text-red-500">Password must be 6 characters or longer</p>
          )}

          {/* Firebase error message */}
          {firebaseError && <p className="text-red-500">{firebaseError}</p>}

          {/* Submit Button */}
          <button className="btn btn-primary w-full text-black mt-2">Register</button>
        </form>

        {/* Redirect Link */}
        <p className="mt-2 text-center text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
        </p>

        {/* Google Sign-In (optional) */}
        <SocialLogin />
      </div>
    </div>
  );
};

export default Register;
