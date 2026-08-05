"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    phone: "",
    address: "",
    instructions: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-[var(--color-beige)]"></div>;

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    let message = `🌿 *New Order – Ruhi Farms*\n\n`;
    message += `━━━━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *Customer Details*\n`;
    message += `Name: ${customerDetails.name}\n`;
    message += `Phone: ${customerDetails.phone}\n`;
    message += `Address: ${customerDetails.address}\n`;
    if (customerDetails.instructions) {
      message += `Special Instructions: ${customerDetails.instructions}\n`;
    }
    message += `\n━━━━━━━━━━━━━━━━━━\n\n`;
    message += `🛒 *Ordered Items*\n\n`;

    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} × ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    message += `\n━━━━━━━━━━━━━━━━━━\n\n`;
    message += `💰 *Total Amount: ₹${totalPrice}*\n\n`;
    message += `Thank you for shopping with Ruhi Farms.\n`;
    message += `━━━━━━━━━━━━━━━━━━`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918999044868?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    clearCart();
  };

  return (
    <div className="min-h-screen bg-[var(--color-beige)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-4xl font-bold text-[var(--color-forest)] mb-12">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-[var(--color-brown)] mb-6">Your cart is empty</h2>
            <p className="text-neutral-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
            <Link href="/shop" className="inline-flex items-center px-8 py-4 bg-[var(--color-forest)] text-white rounded-full font-medium hover:bg-[var(--color-olive)] transition-colors">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Cart Items */}
            <div className="w-full lg:w-2/3 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-24 h-24 relative bg-neutral-50 rounded-xl flex items-center justify-center p-2">
                    <Image src={item.image} alt={item.name} width={80} height={80} className="object-contain" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-bold text-[var(--color-forest)]">{item.name}</h3>
                    <p className="text-[var(--color-gold)] font-bold">₹{item.price}</p>
                  </div>
                  <div className="flex items-center border border-neutral-200 rounded-full h-10">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-full flex items-center justify-center text-neutral-500 hover:text-[var(--color-forest)]"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-full flex items-center justify-center text-neutral-500 hover:text-[var(--color-forest)]"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-xl font-bold text-[var(--color-forest)] w-24 text-right">
                    ₹{item.price * item.quantity}
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Checkout Form */}
            <div className="w-full lg:w-1/3">
              <div className="bg-white rounded-3xl p-8 shadow-sm sticky top-24">
                <h3 className="text-2xl font-bold text-[var(--color-forest)] mb-6">Order Summary</h3>
                
                <div className="flex justify-between mb-4 text-lg">
                  <span className="text-[var(--color-brown)]">Subtotal</span>
                  <span className="font-bold">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between mb-6 text-lg border-b border-neutral-100 pb-6">
                  <span className="text-[var(--color-brown)]">Shipping</span>
                  <span className="font-bold text-[var(--color-olive)]">Free</span>
                </div>
                <div className="flex justify-between mb-8 text-2xl font-bold text-[var(--color-forest)]">
                  <span>Total</span>
                  <span>₹{totalPrice}</span>
                </div>

                <form onSubmit={handleOrder} className="space-y-4">
                  <h4 className="font-bold text-[var(--color-forest)] mb-2">Customer Details</h4>
                  <input 
                    required
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-[var(--color-forest)]"
                    value={customerDetails.name}
                    onChange={e => setCustomerDetails({...customerDetails, name: e.target.value})}
                  />
                  <input 
                    required
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-[var(--color-forest)]"
                    value={customerDetails.phone}
                    onChange={e => setCustomerDetails({...customerDetails, phone: e.target.value})}
                  />
                  <textarea 
                    required
                    placeholder="Delivery Address" 
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-[var(--color-forest)] resize-none"
                    value={customerDetails.address}
                    onChange={e => setCustomerDetails({...customerDetails, address: e.target.value})}
                  />
                  <textarea 
                    placeholder="Special Instructions (Optional)" 
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-[var(--color-forest)] resize-none"
                    value={customerDetails.instructions}
                    onChange={e => setCustomerDetails({...customerDetails, instructions: e.target.value})}
                  />
                  
                  <button 
                    type="submit"
                    className="w-full mt-4 bg-[var(--color-forest)] text-white py-4 rounded-xl font-bold text-lg hover:bg-[var(--color-olive)] transition-colors shadow-lg flex items-center justify-center gap-2"
                  >
                    Order on WhatsApp <ArrowRight className="w-5 h-5" />
                  </button>
                </form>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
