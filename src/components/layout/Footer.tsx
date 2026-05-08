import { Globe, Camera, PlayCircle } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-white/20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-container-margin py-section-gap max-w-[1440px] mx-auto">
        <div className="space-y-6">
          <span className="font-display text-2xl font-bold text-on-surface">FlexWear</span>
          <p className="text-sm leading-relaxed text-on-surface-variant max-w-xs">
            Elevating the modern wardrobe with Mediterranean sensibility and uncompromising luxury craftsmanship.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h5 className="text-sm font-bold uppercase tracking-widest text-on-surface">The House</h5>
          <div className="flex flex-col gap-2 text-sm text-on-surface-variant">
            <Link href="#" className="hover:text-secondary transition-all">Sustainability</Link>
            <Link href="#" className="hover:text-secondary transition-all">Shipping</Link>
            <Link href="#" className="hover:text-secondary transition-all">Returns</Link>
            <Link href="#" className="hover:text-secondary transition-all">Contact</Link>
            <Link href="#" className="hover:text-secondary transition-all">Privacy</Link>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h5 className="text-sm font-bold uppercase tracking-widest text-on-surface">Collections</h5>
          <div className="flex flex-col gap-2 text-sm text-on-surface-variant">
            <Link href="#" className="hover:text-secondary transition-all">Summer 24</Link>
            <Link href="#" className="hover:text-secondary transition-all">Archive</Link>
            <Link href="#" className="hover:text-secondary transition-all">Collaborations</Link>
            <Link href="#" className="hover:text-secondary transition-all">Accessories</Link>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h5 className="text-sm font-bold uppercase tracking-widest text-on-surface">Connect</h5>
          <div className="flex gap-4">
            <button className="text-on-surface-variant hover:text-primary transition-all">
              <Globe size={20} strokeWidth={1.5} />
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-all">
              <Camera size={20} strokeWidth={1.5} />
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-all">
              <PlayCircle size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-container-margin py-8 border-t border-surface-container-highest">
        <p className="text-xs text-on-surface-variant opacity-80">
          © 2024 FlexWear Luxury House. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
