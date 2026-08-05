"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, LogOut, Package, Image as ImageIcon } from "lucide-react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const mockProducts = [
    { id: 1, name: "Premium Afghan Almonds", price: "₹850", stock: 120, category: "Dry Fruits" },
    { id: 2, name: "Organic Whole Cashews", price: "₹950", stock: 85, category: "Dry Fruits" },
    { id: 3, name: "Alphonso Mangoes (1 Dozen)", price: "₹1200", stock: 40, category: "Seasonal Fruits" },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") setIsAuthenticated(true);
    else alert("Incorrect password");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--color-beige)] flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">
          <h2 className="text-3xl font-bold text-[var(--color-forest)] mb-6 text-center">Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter Admin Password" 
              className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:outline-none focus:border-[var(--color-forest)]"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button type="submit" className="w-full bg-[var(--color-forest)] text-white py-3 rounded-xl font-bold hover:bg-[var(--color-olive)] transition-colors">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-neutral-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-neutral-200">
          <h2 className="text-xl font-bold text-[var(--color-forest)]">Ruhi Admin</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-[var(--color-forest)] text-white rounded-xl font-medium">
            <Package className="w-5 h-5" /> Products
          </a>
        </nav>
        <div className="p-4 border-t border-neutral-200">
          <button onClick={() => setIsAuthenticated(false)} className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 w-full rounded-xl transition-colors font-medium">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[var(--color-forest)]">Manage Products</h1>
          <button className="flex items-center gap-2 bg-[var(--color-forest)] text-white px-6 py-3 rounded-xl font-medium hover:bg-[var(--color-olive)] transition-colors shadow-sm">
            <Plus className="w-5 h-5" /> Add New Product
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-neutral-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="p-4 font-semibold text-neutral-600">Product Name</th>
                <th className="p-4 font-semibold text-neutral-600">Category</th>
                <th className="p-4 font-semibold text-neutral-600">Price</th>
                <th className="p-4 font-semibold text-neutral-600">Stock</th>
                <th className="p-4 font-semibold text-neutral-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockProducts.map((product) => (
                <tr key={product.id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                  <td className="p-4 font-medium text-[var(--color-forest)]">{product.name}</td>
                  <td className="p-4 text-neutral-600">{product.category}</td>
                  <td className="p-4 text-[var(--color-gold)] font-bold">{product.price}</td>
                  <td className="p-4 text-neutral-600">{product.stock} units</td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-3">
                      <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                      <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
