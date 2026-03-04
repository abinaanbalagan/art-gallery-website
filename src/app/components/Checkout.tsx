import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { CreditCard, Lock, CheckCircle } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner";

export function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [complete, setComplete] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setProcessing(false);
    setComplete(true);
    clearCart();

    setTimeout(() => {
      navigate("/gallery");
    }, 3000);
  };

  if (cart.length === 0 && !complete) {
    navigate("/cart");
    return null;
  }

  if (complete) {
    return (
      <div className="min-h-screen pt-24 px-4 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-12 h-12" />
          </motion.div>
          <h2 className="text-3xl font-bold text-white mb-4">Order Complete!</h2>
          <p className="text-gray-400 mb-8">
            Thank you for your purchase. Your digital artworks will be delivered to your email shortly.
          </p>
          <p className="text-sm text-gray-500">Redirecting to gallery...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Checkout
          </h1>
          <p className="text-gray-400 text-lg">Complete your purchase securely</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Billing Information */}
              <div className="bg-black/50 border border-cyan-500/20 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2 text-cyan-400" />
                  Payment Information
                </h2>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardName" className="text-white">
                      Cardholder Name
                    </Label>
                    <Input
                      id="cardName"
                      placeholder="John Doe"
                      className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber" className="text-white">
                      Card Number
                    </Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry" className="text-white">
                        Expiry Date
                      </Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv" className="text-white">
                        CVV
                      </Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        maxLength={3}
                        className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Billing Address */}
              <div className="bg-black/50 border border-cyan-500/20 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">Billing Address</h2>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-white">
                      Street Address
                    </Label>
                    <Input
                      id="address"
                      placeholder="123 Main St"
                      className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-white">
                        City
                      </Label>
                      <Input
                        id="city"
                        placeholder="New York"
                        className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip" className="text-white">
                        ZIP Code
                      </Label>
                      <Input
                        id="zip"
                        placeholder="10001"
                        className="bg-black/50 border-cyan-500/20 focus:border-cyan-500/50 text-white"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                disabled={processing}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 h-12"
              >
                {processing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5 mr-2" />
                    Complete Purchase
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-black/50 border border-cyan-500/20 rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-400 flex-1 truncate pr-2">
                      {item.title} x{item.quantity}
                    </span>
                    <span className="text-white">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 pb-6 border-t border-b border-cyan-500/20 pt-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Processing Fee</span>
                  <span>$50</span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-bold text-white mb-6">
                <span>Total</span>
                <span className="text-cyan-400">${(total + 50).toLocaleString()}</span>
              </div>

              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-gray-400">
                    Your payment information is encrypted and secure. This is a demo checkout.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
