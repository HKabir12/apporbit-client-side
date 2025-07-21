import { useEffect, useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { toast } from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useMutation } from "@tanstack/react-query";
import useAuth from "../../../hooks/useAuth";

const CheckoutForm = ({ onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const baseAmount = 2000; // $20.00 in cents
  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  const discountedAmount = Math.floor(
    baseAmount - (baseAmount * discountPercent) / 100
  );
  const MIN_PAYMENT_AMOUNT = 50; // in cents (for USD)

  // if (discountedAmount < MIN_PAYMENT_AMOUNT) {
  //   toast.error("Discount too high. Final amount must be at least $0.50");
  //   return;
  // }
  // Create payment intent whenever discount changes
  useEffect(() => {
    if (discountedAmount < MIN_PAYMENT_AMOUNT) {
      setClientSecret(""); // blank out clientSecret so form doesn't submit
      return;
    }

    axiosSecure
      .post("/create-payment-intent", { price: discountedAmount / 100 })
      .then((res) => setClientSecret(res.data.clientSecret))
      .catch(() => toast.error("Failed to create payment intent"));
  }, [axiosSecure, discountedAmount]);

  // ✅ Verify user after success (coupon or payment)
  const verifyUser = async () => {
    try {
      await axiosSecure.patch(`/users/verify/${user?.email}`);
      toast.success("You are now verified!");
      onSuccess(); // notify parent
    } catch {
      toast.error("Failed to verify user");
    }
  };

  // Handle Coupon Apply
  const couponMutation = useMutation({
    mutationFn: async (code) => {
      const res = await axiosSecure.get(`/coupons/validate/${code}`);
      return res.data;
    },
    onSuccess: async (data) => {
      setDiscountPercent(parseFloat(data.discount));
      toast.success(`Coupon applied! ${data.discount}% off`);
      await verifyUser(); // ✅ verify user on valid coupon
    },
    onError: () => {
      setDiscountPercent(0);
      toast.error("Invalid or expired coupon");
    },
  });

  const handleApplyCoupon = () => {
    if (!couponCode) return toast.error("Please enter a coupon code");
    couponMutation.mutate(couponCode);
  };

  // Handle Payment
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    setProcessing(true);
    setError("");

    const card = elements.getElement(CardElement);
    if (!card) {
      setError("Card details not found.");
      setProcessing(false);
      return;
    }

    const { error: methodError, paymentMethod } =
      await stripe.createPaymentMethod({
        type: "card",
        card,
      });

    if (methodError) {
      setError(methodError.message);
      setProcessing(false);
      return;
    }

    const { error: confirmError, paymentIntent } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod.id,
      });

    if (confirmError) {
      setError(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      toast.success("Payment successful!");
      await verifyUser(); // ✅ verify user on payment success
    } else {
      toast.error("Payment failed");
    }

    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-lg mx-auto">
      {/* Coupon Input */}
      <div className="flex items-center gap-3 mb-4">
        <input
          type="text"
          placeholder="Enter coupon code"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800 placeholder:text-gray-400"
          disabled={processing}
        />
        <button
          type="button"
          onClick={handleApplyCoupon}
          disabled={processing || couponMutation.isLoading}
          className={`btn btn-sm font-semibold transition-colors ${
            couponMutation.isLoading || processing
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {couponMutation.isLoading ? "Checking..." : "Apply"}
        </button>
      </div>

      {/* Card Element */}
      <div className="border border-gray-300 rounded-md p-4 mb-4 bg-white shadow-sm">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#1F2937", // gray-800
                "::placeholder": { color: "#9CA3AF" }, // gray-400
              },
              invalid: { color: "#EF4444" }, // red-500
            },
          }}
        />
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-sm font-medium mb-2">{error}</p>
      )}

      {/* Pay button */}
      <button
        type="submit"
        disabled={!stripe || processing}
        className={`btn btn-block text-white font-semibold tracking-wide transition-all ${
          processing
            ? "bg-purple-400 cursor-not-allowed"
            : "bg-purple-600 hover:bg-purple-700"
        }`}
      >
        {processing
          ? "Processing..."
          : `Pay $${(discountedAmount / 100).toFixed(2)}`}
      </button>
    </form>
  );
};

export default CheckoutForm;
