import { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import CheckoutForm from "./Payment/CheckoutForm";

const stripePromise = loadStripe(import.meta.env.VITE_payment_Key);

const MyProfile = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    if (user?.email) {
      axiosSecure.get(`/users/status/${user.email}`).then((res) => {
        setIsSubscribed(res.data?.isSubscribed);
      });
    }
  }, [user, axiosSecure]);

  const handleSubscriptionSuccess = () => {
    setIsSubscribed(true);
    toast.success("Subscription successful!");
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-gray-900 rounded-xl p-6 shadow-xl text-white">
        <div className="flex items-center gap-4">
          <img
            src={user?.photoURL}
            alt="profile"
            className="w-20 h-20 rounded-full border-4 border-purple-500"
          />
          <div>
            <h2 className="text-2xl font-bold">{user?.displayName}</h2>
            <p className="text-gray-400">{user?.email}</p>
            {isSubscribed ? (
              <span className="badge badge-success mt-2">
                ✅ Verified Member
              </span>
            ) : (
              <span className="badge badge-warning mt-2">Not Verified</span>
            )}
          </div>
        </div>

        {!isSubscribed && (
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4">
              Become a Verified Member
            </h3>
            <Elements stripe={stripePromise}>
              <CheckoutForm onSuccess={handleSubscriptionSuccess} />
            </Elements>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
