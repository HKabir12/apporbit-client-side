import { useEffect, useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { toast } from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useMutation } from "@tanstack/react-query";

const CheckoutForm = ({ onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();

  const baseAmount = 2000; // $20.00 in cents
  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  const discountedAmount = Math.floor(
    baseAmount - (baseAmount * discountPercent) / 100
  );

  // ❶ Generate clientSecret when component mounts or discount changes
  useEffect(() => {
    axiosSecure
      .post("/create-payment-intent", { price: discountedAmount / 100 })
      .then((res) => setClientSecret(res.data.clientSecret))
      .catch(() => toast.error("Failed to create payment intent"));
  }, [axiosSecure, discountPercent]);

  // ❷ Handle Coupon Apply with TanStack Query Mutation
  const couponMutation = useMutation({
    mutationFn: async (code) => {
      const res = await axiosSecure.get(`/coupons/validate/${code}`);
      return res.data;
    },
    onSuccess: (data) => {
      setDiscountPercent(parseFloat(data.discount));
      toast.success(`Coupon applied! ${data.discount}% off`);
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

  // ❸ Handle Stripe Payment Submission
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
      onSuccess(); // Notify parent
    } else {
      toast.error("Payment failed");
    }

    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-lg mx-auto">
      {/* Coupon Input */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Enter coupon code"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          className="input input-bordered w-full"
          disabled={processing}
        />
        <button
          type="button"
          onClick={handleApplyCoupon}
          disabled={processing || couponMutation.isLoading}
          className="btn btn-sm btn-primary"
        >
          {couponMutation.isLoading ? "Checking..." : "Apply"}
        </button>
      </div>

      {/* Stripe Card Element */}
      <div className="border border-gray-300 rounded p-4">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#333",
                "::placeholder": { color: "#999" },
              },
              invalid: { color: "#e53935" },
            },
          }}
        />
      </div>

      {/* Error display */}
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {/* Payment Button */}
      <button
        type="submit"
        disabled={!stripe || processing}
        className={`btn btn-block bg-purple-600 hover:bg-purple-700 text-white ${
          processing && "opacity-50 cursor-not-allowed"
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
