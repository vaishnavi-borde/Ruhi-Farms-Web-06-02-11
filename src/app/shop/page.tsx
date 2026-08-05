"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Search } from "lucide-react";
import { products as allProducts, categories } from "@/data/products";

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = allProducts.filter(product => {
    let matchesCategory = false;
    if (activeCategory === "All") matchesCategory = true;
    else if (activeCategory === "Best Sellers") matchesCategory = product.isFeatured || false;
    else matchesCategory = product.category === activeCategory;

    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[var(--color-background)] py-12 border-t border-[var(--color-forest)]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[var(--color-forest)]/10 pb-8">
          <div>
            <h2 className="text-xs font-bold text-[var(--color-olive)] uppercase tracking-[0.2em] mb-2">Our Collection</h2>
            <h1 className="text-4xl font-black text-[var(--color-forest)] tracking-tighter">THE BOUTIQUE</h1>
          </div>
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search collection..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-b border-[var(--color-forest)]/20 focus:outline-none focus:border-[var(--color-forest)] transition-colors bg-transparent text-[var(--color-forest)] text-sm uppercase tracking-widest placeholder-[var(--color-forest)]/40"
            />
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--color-forest)]/40 w-4 h-4" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar / Filters */}
          <div className="w-full lg:w-48 flex-shrink-0">
            <div className="sticky top-40">
              <h3 className="text-xs font-bold text-[var(--color-olive)] uppercase tracking-[0.2em] mb-6">Filter By</h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left text-xs uppercase tracking-widest py-2 transition-colors ${activeCategory === category
                          ? "text-[var(--color-forest)] font-black border-b border-[var(--color-forest)]"
                          : "text-[var(--color-forest)]/50 hover:text-[var(--color-forest)] font-medium"
                        }`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={product.id}
                    className="group border border-[var(--color-forest)]/10 p-6 flex flex-col h-full hover:shadow-2xl hover:shadow-[var(--color-forest)]/10 transition-all duration-500 bg-white rounded-[2rem]"
                  >
                    <Link href={`/shop/${product.id}`} className="flex-grow flex flex-col">
                      <div className="relative h-64 bg-[var(--color-beige)] mb-6 overflow-hidden flex items-center justify-center p-6 rounded-2xl">
                        <Image src={product.image} alt={product.name} fill className="object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-700 ease-out" />
                      </div>
                      <div className="space-y-1 mb-6 flex-grow px-2">
                        <p className="text-[10px] text-[var(--color-olive)] font-bold uppercase tracking-widest">{product.category}</p>
                        <h4 className="text-lg font-black text-[var(--color-forest)] leading-tight group-hover:text-[var(--color-olive)] transition-colors">{product.name}</h4>
                        <p className="text-xs text-[var(--color-forest)]/60">{product.weight}</p>
                        <p className="text-xl font-black text-[var(--color-gold)] mt-2">₹{product.price}</p>
                      </div>
                    </Link>
                    <Link href={`/shop/${product.id}`} className="w-full text-center border border-[var(--color-forest)] text-[var(--color-forest)] py-3 text-xs uppercase tracking-widest font-bold hover:bg-[var(--color-forest)] hover:text-white rounded-full transition-colors">
                      View Details
                    </Link>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-neutral-500">
                  <p className="text-lg">No products found matching your criteria.</p>
                  <button onClick={() => { setSearchQuery(""); setActiveCategory("All") }} className="mt-4 text-[var(--color-forest)] underline">Clear Filters</button>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
