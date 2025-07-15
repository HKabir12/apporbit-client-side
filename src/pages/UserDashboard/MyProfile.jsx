import { useState } from "react";
// Your custom Auth hook
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
} from "@stripe/react-stripe-js";
// import CheckoutForm from "./CheckoutForm";
import toast from "react-hot-toast";
import CheckoutForm from "./Payment/CheckoutForm";
import useAuth from "../../hooks/useAuth";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const MyProfile = () => {
  const { user, isSubscribed, setIsSubscribed } = useAuth(); // Custom context
  const [showModal, setShowModal] = useState(false);

  const handleSubscriptionSuccess = () => {
    setIsSubscribed(true); // update context
    toast.success("Membership subscription successful!");
    setShowModal(false);
  };

  return (
    <div className="max-w-2xl mx-auto bg-base-100 p-6 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">My Profile</h2>

      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src={user?.photoURL}
          alt="User"
          className="w-32 h-32 rounded-full border-4 border-primary"
        />

        <div className="space-y-2">
          <p><span className="font-semibold">Name:</span> {user?.displayName}</p>
          <p><span className="font-semibold">Email:</span> {user?.email}</p>

          {isSubscribed ? (
            <div className="badge badge-success text-white text-sm px-4 py-2 mt-2">
              Status: Verified
            </div>
          ) : (
            <button
              className="btn btn-primary mt-4"
              onClick={() => setShowModal(true)}
            >
              Subscribe - $9.99
            </button>
          )}
        </div>
      </div>

      {/* Stripe Checkout Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-8 w-[95%] max-w-md relative">
            <button
              onClick={() => setShowModal(false)}
              className="btn btn-sm btn-circle absolute right-2 top-2"
            >
              ✕
            </button>
            <h3 className="text-lg font-bold mb-4">Complete Your Payment</h3>
            <Elements stripe={stripePromise}>
              <CheckoutForm onSuccess={handleSubscriptionSuccess} />
            </Elements>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProfile;
