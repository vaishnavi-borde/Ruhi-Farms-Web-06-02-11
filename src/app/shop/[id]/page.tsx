"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Minus, Plus, Heart, Share2, Truck, ShieldCheck } from "lucide-react";
import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { products as allProducts } from "@/data/products";

export default function ProductDetails() {
  const params = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  // Parse ID or fallback to first product
  const productId = parseInt(params.id as string) || 1;
  const product = allProducts.find(p => p.id === productId) || allProducts[0];

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <Link href="/shop" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-forest)]/50 hover:text-[var(--color-forest)] transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" /> Back to Collection
        </Link>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Image Section */}
          <div className="w-full lg:w-1/2 flex items-center justify-center bg-white border border-[var(--color-forest)]/10 p-12 relative min-h-[500px] rounded-[2.5rem]">
            <div className="absolute top-8 left-8 text-xs font-bold text-[var(--color-olive)] uppercase tracking-[0.2em] z-10 bg-[var(--color-beige)] px-4 py-2 rounded-full">
              {product.category}
            </div>
            <Image 
              src={product.image} 
              alt={product.name} 
              fill
              className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700 ease-out p-16" 
            />
          </div>

          {/* Details Section */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center py-8">
            <div className="mb-12 border-b border-[var(--color-forest)]/10 pb-12">
              <h1 className="text-4xl md:text-5xl font-black text-[var(--color-forest)] mb-6 tracking-tighter leading-tight">{product.name}</h1>
              <p className="text-3xl font-black text-[var(--color-gold)] mb-8">₹{product.price}</p>
              <p className="text-lg text-[var(--color-forest)]/70 leading-relaxed font-light">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-12">
               <div>
                 <p className="text-xs font-bold text-[var(--color-olive)] uppercase tracking-widest mb-2">Origin</p>
                 <p className="text-lg font-medium text-[var(--color-forest)]">{product.origin}</p>
               </div>
               <div>
                 <p className="text-xs font-bold text-[var(--color-olive)] uppercase tracking-widest mb-2">Weight</p>
                 <p className="text-lg font-medium text-[var(--color-forest)]">{product.weight}</p>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center mb-12">
               <div className="flex items-center border border-[var(--color-forest)]/20 rounded-full w-full sm:w-32 h-14 overflow-hidden">
                 <button 
                   onClick={() => setQuantity(Math.max(1, quantity - 1))}
                   className="w-10 h-full flex items-center justify-center text-[var(--color-forest)] hover:bg-[var(--color-forest)]/5 transition-colors"
                 >
                   <Minus className="w-4 h-4" />
                 </button>
                 <span className="flex-1 text-center font-bold text-sm text-[var(--color-forest)]">{quantity}</span>
                 <button 
                   onClick={() => setQuantity(quantity + 1)}
                   className="w-10 h-full flex items-center justify-center text-[var(--color-forest)] hover:bg-[var(--color-forest)]/5 transition-colors"
                 >
                   <Plus className="w-4 h-4" />
                 </button>
               </div>

               <button 
                 onClick={handleAddToCart}
                 className="flex-1 w-full bg-[var(--color-forest)] text-white h-14 text-sm font-bold uppercase tracking-widest hover:bg-[var(--color-olive)] transition-all rounded-full hover:scale-105 active:scale-95 shadow-lg shadow-[var(--color-forest)]/20"
               >
                 {added ? "Added to Cart" : "Add to Cart"}
               </button>
            </div>

            <div className="border-t border-[var(--color-forest)]/10 pt-8 space-y-6">
              <div className="flex items-center gap-4 text-[var(--color-forest)]/70">
                <Truck className="w-5 h-5 text-[var(--color-gold)] stroke-[1.5]" />
                <span className="font-light text-sm tracking-wide">Free shipping on orders over ₹2000</span>
              </div>
              <div className="flex items-center gap-4 text-[var(--color-forest)]/70">
                <ShieldCheck className="w-5 h-5 text-[var(--color-gold)] stroke-[1.5]" />
                <span className="font-light text-sm tracking-wide">100% Organic & Authenticity Guaranteed</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
