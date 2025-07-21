import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

import toast from "react-hot-toast";
import useAuth from "../../../hooks/useAuth";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [axiosSecure] = useAxiosSecure();
  const { user } = useAuth();

  const [price, setPrice] = useState(1000); // base price: 1000 BDT
  const [clientSecret, setClientSecret] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountedAmount, setDiscountedAmount] = useState(price);
  const [transactionId, setTransactionId] = useState("");

  // Create Payment Intent
  useEffect(() => {
    if (discountedAmount <= 0) return;

    axiosSecure
      .post("/create-payment-intent", { price: discountedAmount / 100 })
      .then((res) => setClientSecret(res.data.clientSecret))
      .catch(() => toast.error("Failed to create payment intent"));
  }, [axiosSecure, discountedAmount]);

  // Handle Coupon Apply
  const handleApplyCoupon = async () => {
    try {
      const res = await axiosSecure.get(`/coupons/validate/${couponCode}`);
      const { percent } = res.data;

      const discount = (price * percent) / 100;
      const newAmount = price - discount;

      setDiscountPercent(percent);
      setDiscountedAmount(newAmount);

      toast.success(`Coupon applied! You got ${percent}% off.`);
    } catch (error) {
      console.error(error);
      toast.error("Invalid coupon code.");
      setDiscountPercent(0);
      setDiscountedAmount(price);
    }
  };

  // Handle Payment Submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: user?.displayName || "anonymous",
            email: user?.email || "unknown@example.com",
          },
        },
      });

    if (confirmError) {
      toast.error(confirmError.message);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      setTransactionId(paymentIntent.id);

      const paymentData = {
        email: user?.email,
        transactionId: paymentIntent.id,
        amount: discountedAmount / 100,
        date: new Date(),
        couponCode,
        discountPercent,
        status: "paid",
      };

      const res = await axiosSecure.post("/payments", paymentData);

      if (res.data.status === "success") {
        Swal.fire({
          icon: "success",
          title: "Payment Successful!",
          text: "You are now verified!",
          timer: 2000,
          showConfirmButton: false,
        });

        // Optional: refresh user info
        // window.location.reload();
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Checkout Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">
            <span className="text-lg font-semibold">Coupon Code</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="input input-bordered w-full"
              placeholder="Enter coupon code"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              className="btn btn-primary"
            >
              Apply
            </button>
          </div>
        </div>

        <div>
          <p className="text-lg font-medium">
            Original Price: ৳{price / 100}
          </p>
          {discountPercent > 0 && (
            <p className="text-green-500">
              Discount: {discountPercent}% → ৳{discountedAmount / 100}
            </p>
          )}
        </div>

        <div className="border rounded-md p-4 bg-white dark:bg-gray-800">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#ffffff",
                  "::placeholder": {
                    color: "#a0aec0",
                  },
                },
                invalid: {
                  color: "#e53e3e",
                },
              },
            }}
          />
        </div>

        <button
          type="submit"
          disabled={!stripe || !clientSecret}
          className="btn btn-accent w-full"
        >
          Pay ৳{discountedAmount / 100}
        </button>
      </form>

      {transactionId && (
        <div className="mt-4 text-green-500 text-center">
          <p>Transaction ID:</p>
          <p className="font-mono">{transactionId}</p>
        </div>
      )}
    </div>
  );
};

export default CheckoutForm;
