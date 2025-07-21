import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import toast from "react-hot-toast";
import CheckoutForm from "./Payment/CheckoutForm";
import useAuth from "../../hooks/useAuth";

const stripePromise = loadStripe(import.meta.env.VITE_payment_Key);

const MyProfile = () => {
  const { user, isSubscribed: initialSubscribed } = useAuth();
  const [isSubscribed, setIsSubscribed] = useState(initialSubscribed || false);
  const [showModal, setShowModal] = useState(false);

  const handleSubscriptionSuccess = () => {
    setIsSubscribed(true);
    toast.success("Membership subscription successful!");
    setShowModal(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-800 p-4">
      <div className="max-w-md w-full mx-auto rounded-2xl shadow-2xl p-8 bg-white transform transition-all duration-300 hover:scale-105">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-purple-800">
          My Profile
        </h2>

        <div className="flex flex-col items-center gap-6">
          <img
            src={user?.photoURL}
            alt="User"
            className="w-32 h-32 rounded-full border-4 border-purple-500 shadow-lg object-cover"
          />

          <div className="space-y-3 text-center">
            <p className="text-2xl font-bold text-gray-900">{user?.displayName}</p>
            <p className="text-md text-gray-500">{user?.email}</p>

            {isSubscribed ? (
              <div className="inline-flex items-center justify-center px-6 py-2 mt-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-lg font-semibold rounded-full shadow-lg">
                Status: Verified <span className="ml-2 text-xl">✔</span>
              </div>
            ) : (
              <>
                <button
                  className="w-full py-3 mt-6 bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-semibold rounded-xl shadow-lg hover:from-purple-700 hover:to-indigo-800 transition duration-300 transform hover:-translate-y-1"
                  onClick={() => setShowModal(true)}
                >
                  Subscribe to Membership - $20.00
                </button>
                <p className="text-sm text-gray-500 mt-2">
                  Unlock exclusive benefits and features.
                </p>
              </>
            )}
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md relative shadow-2xl animate-fade-in-up">
              <button
                onClick={() => setShowModal(false)}
                className="btn btn-sm btn-circle absolute right-4 top-4 bg-gray-200 hover:bg-gray-300 text-gray-700 border-none"
              >
                ✕
              </button>
              <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
                Pay $20 for Subscription
              </h3>
              <Elements stripe={stripePromise}>
                <CheckoutForm onSuccess={handleSubscriptionSuccess} />
              </Elements>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
