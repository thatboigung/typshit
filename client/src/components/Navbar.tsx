import { Link } from "wouter";
import { ShoppingBag, Menu } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 mix-blend-difference text-white"
    >
      <div className="flex items-center gap-4">
        <Menu className="w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity" />
        <span className="hidden md:block font-sans text-xs tracking-widest uppercase">Menu</span>
      </div>

      <Link href="/">
        <a className="font-display text-2xl md:text-4xl font-black tracking-tighter uppercase select-none cursor-pointer">
          Type<span className="italic font-light">SHit</span>
        </a>
      </Link>

      <div className="flex items-center gap-4">
        <span className="hidden md:block font-sans text-xs tracking-widest uppercase">Cart (0)</span>
        <ShoppingBag className="w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity" />
      </div>
    </motion.nav>
  );
}
