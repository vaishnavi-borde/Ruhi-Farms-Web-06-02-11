import Link from "next/link";
import { Share2, Camera, MessageCircle, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--color-forest)] border-t border-[var(--color-forest)]/10 text-[var(--color-beige)] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <h3 className="text-2xl font-black mb-6 text-[var(--color-background)] tracking-tighter uppercase">Ruhi Farms</h3>
            <p className="text-sm text-[var(--color-beige)]/80 mb-6 leading-relaxed max-w-xs">
              Curating the world's finest organic dry fruits, rare spices, and seasonal harvests. Delivered directly from the source to your doorstep.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-[var(--color-background)] hover:text-[var(--color-olive)] transition-colors"><Share2 className="w-5 h-5" /></a>
              <a href="#" className="text-[var(--color-background)] hover:text-[var(--color-olive)] transition-colors"><Camera className="w-5 h-5" /></a>
              <a href="#" className="text-[var(--color-background)] hover:text-[var(--color-olive)] transition-colors"><MessageCircle className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold mb-6 text-[var(--color-background)] uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4 text-sm text-[var(--color-beige)]/80">
              <li><Link href="/" className="hover:text-[var(--color-olive)] transition-colors">Home</Link></li>
              <li><Link href="/shop" className="hover:text-[var(--color-olive)] transition-colors">Shop</Link></li>
              <li><Link href="/#about" className="hover:text-[var(--color-olive)] transition-colors">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold mb-6 text-[var(--color-background)] uppercase tracking-widest">Categories</h4>
            <ul className="space-y-4 text-sm text-[var(--color-beige)]/80">
              <li><Link href="/shop?category=Best+Sellers" className="hover:text-[var(--color-olive)] transition-colors">Best Sellers</Link></li>
              <li><Link href="/shop?category=Dry+Fruits" className="hover:text-[var(--color-olive)] transition-colors">Dry Fruits</Link></li>
              <li><Link href="/shop?category=Spices" className="hover:text-[var(--color-olive)] transition-colors">Spices</Link></li>
              <li><Link href="/shop?category=Himalayan+Special" className="hover:text-[var(--color-olive)] transition-colors">Himalayan Special</Link></li>
              <li><Link href="/shop?category=Seasonal" className="hover:text-[var(--color-olive)] transition-colors">Seasonal Products</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold mb-6 text-[var(--color-background)] uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-4 text-sm text-[var(--color-beige)]/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0" />
                <span>D302, Shree Darshan Society, Nana Nagar, Kirkatwadi, Pune, Maharashtra 411024</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0" />
                <span>+91 89990 44868</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0" />
                <span>contact@ruhifarms.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} Ruhi Farms. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
