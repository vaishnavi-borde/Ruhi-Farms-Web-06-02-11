"use client";

import Hero from "@/components/home/Hero";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Truck, Droplets, Star, ChevronDown } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 3);

  const faqs = [
    { question: "How long does delivery take?", answer: "Delivery usually takes 2-4 business days depending on your location." },
    { question: "Are your products 100% organic?", answer: "Yes! We source directly from our own organic farms and certified partner farmers." },
    { question: "Do you accept returns?", answer: "We have a 7-day return policy for sealed, unused products." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* About Section */}
      <section id="about" className="py-16 md:py-32 bg-[var(--color-background)] border-t border-[var(--color-forest)]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
            <div className="w-full md:w-1/2 relative h-[600px] overflow-hidden group rounded-[2rem]">
               <div className="absolute inset-0 bg-[var(--color-beige)] flex items-center justify-center transition-transform duration-700 group-hover:scale-105 p-12">
                  <Image src="/images/about-spice.png" alt="Ruhi Farms Heritage" fill className="object-contain drop-shadow-2xl" />
               </div>
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <h2 className="text-xs font-bold text-[var(--color-olive)] uppercase tracking-[0.2em]">Our Heritage</h2>
              <h3 className="text-4xl md:text-5xl font-black text-[var(--color-forest)] leading-[1.1] tracking-tighter">
                TRADITION MEETS <br/> MODERN PURITY.
              </h3>
              <p className="text-lg text-[var(--color-forest)]/80 leading-relaxed font-light">
                Ruhi Farms was born from a simple belief: the best flavors come from quality ingredients grown with care and harvested at the exact right moment. Our direct-to-home journey ensures every bite remains as pristine as nature intended.
              </p>
              <div className="pt-4">
                <Link href="/about" className="inline-flex items-center gap-2 font-bold text-[var(--color-forest)] hover:text-[var(--color-olive)] uppercase tracking-widest text-xs transition-colors border-b-2 border-[var(--color-forest)] hover:border-[var(--color-olive)] pb-1">
                  Discover Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="py-16 md:py-32 bg-[var(--color-beige)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-xs font-bold text-[var(--color-olive)] uppercase tracking-[0.2em] mb-3">Curated Selection</h2>
              <h3 className="text-4xl font-black text-[var(--color-forest)] tracking-tighter">SIGNATURE COLLECTION</h3>
            </div>
            <Link href="/shop" className="inline-flex items-center gap-2 font-bold text-[var(--color-forest)] hover:text-[var(--color-olive)] uppercase tracking-widest text-xs transition-colors border-b-2 border-[var(--color-forest)] hover:border-[var(--color-olive)] pb-1">
              View All Products
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProducts.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -5 }}
                className="bg-white p-8 group transition-all duration-300 relative border border-[var(--color-forest)]/5 hover:shadow-2xl hover:shadow-[var(--color-forest)]/10 rounded-[2rem]"
              >
                <div className="absolute top-6 left-6 text-xs font-bold text-[var(--color-forest)] uppercase tracking-widest z-10 bg-[var(--color-beige)] px-3 py-1 rounded-full">
                  Premium
                </div>
                <Link href={`/shop/${product.id}`} className="block h-72 relative mb-8 overflow-hidden flex items-center justify-center">
                  <Image src={product.image} alt={product.name} fill className="object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-700 ease-out p-6" />
                </Link>
                <div className="text-left space-y-2 border-t border-[var(--color-forest)]/10 pt-6">
                  <p className="text-xs text-[var(--color-olive)] font-bold uppercase tracking-widest">{product.category}</p>
                  <div className="flex justify-between items-start gap-4">
                    <h4 className="text-lg font-black text-[var(--color-forest)] leading-tight">{product.name}</h4>
                    <p className="text-lg font-black text-[var(--color-gold)]">₹{product.price}</p>
                  </div>
                  <p className="text-sm text-[var(--color-forest)]/60">{product.weight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-32 bg-[var(--color-forest)] text-[var(--color-background)] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
             <h2 className="text-xs font-bold text-[var(--color-olive)] uppercase tracking-[0.2em] mb-4">The Standard</h2>
             <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter text-[var(--color-background)]">UNCOMPROMISING QUALITY</h2>
             <p className="text-lg text-[var(--color-beige)]/80 max-w-2xl mx-auto font-light">We are committed to delivering the highest caliber of organic produce, setting the benchmark for taste and purity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
             {[
               { icon: Leaf, title: "Farm Fresh", desc: "Harvested daily and shipped directly to you." },
               { icon: ShieldCheck, title: "Pure Organic", desc: "100% natural, strictly no artificial additives." },
               { icon: Truck, title: "Priority Delivery", desc: "Express shipping for maximum freshness." },
               { icon: Droplets, title: "Hand Selected", desc: "Carefully sorted for absolute perfection." },
             ].map((feature, idx) => (
               <div key={idx} className="flex flex-col items-center group">
                 <div className="mb-6 text-[var(--color-gold)] group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-10 h-10 stroke-[1.5]" />
                 </div>
                 <h4 className="text-sm font-bold uppercase tracking-widest mb-3 text-[var(--color-background)]">{feature.title}</h4>
                 <p className="text-sm text-[var(--color-beige)]/80 leading-relaxed font-light">{feature.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className="py-16 md:py-32 bg-[var(--color-background)] border-b border-[var(--color-forest)]/10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xs font-bold text-[var(--color-olive)] text-center uppercase tracking-[0.2em] mb-4">Testimonials</h2>
            <h2 className="text-4xl font-black text-center text-[var(--color-forest)] mb-20 tracking-tighter">CLIENT EXPERIENCES</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {[
                 {
                   name: "Uma Khandegaonkar",
                   location: "Pune",
                   review: "Naturally grown dry fruits with incredible freshness—every piece tastes pure, rich, and full of natural flavor. Perfect for healthy snacking!"
                 },
                 {
                   name: "Poonam Sarkar",
                   location: "Wagholi",
                   review: "These naturally grown dry fruits are amazingly fresh and flavorful. Truly wholesome and free from artificial processing."
                 },
                 {
                   name: "Asha Vasmatkar",
                   location: "Pune",
                   review: "Fresh, naturally grown dry fruits that deliver real taste and quality. You can feel the purity in every bite."
                 }
               ].map((item, idx) => (
                 <div key={idx} className="flex flex-col text-center items-center">
                   <div className="flex text-[var(--color-gold)] mb-8 gap-1">
                     {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                   </div>
                   <p className="text-lg text-[var(--color-forest)]/80 mb-10 leading-relaxed font-serif italic">"{item.review}"</p>
                   <div>
                     <h5 className="font-bold text-[var(--color-forest)] uppercase tracking-widest text-xs mb-1">{item.name}</h5>
                     <p className="text-xs text-[var(--color-olive)] uppercase tracking-widest">{item.location}</p>
                   </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-32 bg-[var(--color-beige)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs font-bold text-[var(--color-olive)] text-center uppercase tracking-[0.2em] mb-4">Information</h2>
          <h2 className="text-4xl font-black text-center text-[var(--color-forest)] mb-20 tracking-tighter">COMMON INQUIRIES</h2>
          <div className="space-y-2">
             {faqs.map((faq, idx) => (
               <div key={idx} className="border-b border-[var(--color-forest)]/10">
                 <button 
                   onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                   className="w-full py-6 flex justify-between items-center text-left hover:text-[var(--color-olive)] transition-colors"
                 >
                   <span className="font-bold text-[var(--color-forest)] text-sm uppercase tracking-wider">{faq.question}</span>
                   <ChevronDown className={`w-5 h-5 text-[var(--color-forest)] transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                 </button>
                 {activeFaq === idx && (
                   <div className="pb-8 text-[var(--color-forest)]/80 font-light leading-relaxed">
                     {faq.answer}
                   </div>
                 )}
               </div>
             ))}
          </div>
        </div>
      </section>

    </div>
  );
}
