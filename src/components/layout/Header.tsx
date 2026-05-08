'use client';

import { Search, Heart, ShoppingBag, User, X, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  { name: 'New Arrivals', path: '/' },
  { name: 'Collection', path: '/collection' },
  { name: 'Men', path: '/men' },
  { name: 'Women', path: '/women' },
  { name: 'Lookbook', path: '/lookbook' },
];

export default function Header() {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="fixed top-0 w-full bg-surface/70 backdrop-blur-3xl border-b border-white/20 shadow-[0_20px_50px_rgba(0,100,150,0.05)] z-[100]">
      <div className="relative flex justify-between items-center px-gutter py-4 max-w-[1440px] mx-auto overflow-hidden">
        <div className="flex items-center gap-8">
          <button 
            className="md:hidden text-on-surface-variant hover:text-primary transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <Link href="/" className="font-display text-3xl font-bold tracking-tighter text-on-surface shrink-0">
            FlexWear
          </Link>
          
          <nav className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <motion.div
                key={item.name}
                animate={{ opacity: isSearchOpen ? 0 : 1, x: isSearchOpen ? -20 : 0 }}
                className={cn(isSearchOpen && "pointer-events-none")}
              >
                <Link
                  href={item.path}
                  className={cn(
                    "text-sm font-semibold tracking-wide transition-colors duration-300",
                    pathname === item.path 
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-on-surface-variant hover:text-primary"
                  )}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div 
                initial={{ opacity: 0, x: 50, width: 0 }}
                animate={{ opacity: 1, x: 0, width: 'auto' }}
                exit={{ opacity: 0, x: 50, width: 0 }}
                className="absolute right-[180px] md:right-[200px] top-1/2 -translate-y-1/2 w-full max-w-[200px] lg:max-w-xs hidden md:block z-10"
              >
                <div className="relative">
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search collection..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant rounded-full px-6 py-2 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-sm"
                  />
                  <button 
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
                  >
                    <X size={14} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Link href="/profile" className="text-on-surface-variant hover:text-primary transition-transform active:scale-110 relative group">
            <User size={22} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full border border-white scale-0 group-hover:scale-100 transition-transform"></span>
          </Link>
          <button 
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              if (isMobileMenuOpen) setIsMobileMenuOpen(false);
            }}
            className={cn(
              "text-on-surface-variant hover:text-primary transition-all active:scale-110",
              isSearchOpen && "text-primary"
            )}
          >
            <Search size={22} strokeWidth={1.5} />
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-transform active:scale-110 hidden sm:block">
            <Heart size={22} strokeWidth={1.5} />
          </button>
          <Link href="/checkout" className="text-on-surface-variant hover:text-primary transition-transform active:scale-110">
            <ShoppingBag size={22} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-outline-variant overflow-hidden"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-bold tracking-tight uppercase",
                    pathname === item.path ? "text-primary" : "text-on-surface"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-outline-variant overflow-hidden"
          >
            <div className="px-gutter py-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search collection..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-surface-container-low border-none rounded-lg px-12 py-4 text-sm font-medium outline-none"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
