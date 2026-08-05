"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--color-background)] pt-24 lg:pt-24 pb-12 lg:pb-16">
      
      <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--color-olive)] via-[var(--color-background)] to-[var(--color-background)] pointer-events-none"></div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-start items-center justify-between gap-8 lg:gap-12">
        
        {/* Text Content */}
        <div className="flex-1 text-left mt-8 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block mb-4 px-3 py-1 bg-[var(--color-forest)]/10 text-[var(--color-forest)] text-xs font-bold uppercase tracking-widest rounded-full"
          >
            New Harvest Arrived
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-8xl font-black text-[var(--color-forest)] tracking-tighter mb-6 leading-[0.9]"
          >
            NATURE'S <br/> FINEST.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-[var(--color-olive)] mb-10 max-w-lg leading-relaxed font-medium"
          >
            Curating the world's most premium organic dry fruits and rare spices. Exceptional quality, delivered directly to your doorstep.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link href="/shop" className="px-10 py-4 bg-[var(--color-forest)] text-white rounded-full text-sm uppercase tracking-widest font-bold hover:bg-[var(--color-olive)] transition-all w-full sm:w-auto text-center hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl shadow-[var(--color-forest)]/20">
              Explore Collection
            </Link>
            <Link href="/#about" className="px-10 py-4 bg-transparent text-[var(--color-forest)] border border-[var(--color-forest)] rounded-full text-sm uppercase tracking-widest font-bold hover:bg-[var(--color-forest)]/5 transition-all w-full sm:w-auto text-center">
              Our Story
            </Link>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="flex-1 relative h-[400px] lg:h-[500px] w-full"
        >
          <Image 
            src="/images/hero-bowl.png" 
            alt="Premium Organic Mix" 
            fill 
            className="object-contain drop-shadow-2xl"
            priority
          />
        </motion.div>

      </div>
    </section>
  );
}
