'use client';

import { ArrowRight, ArrowUpRight, Heart } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ALL_PRODUCTS, MOCK_CATEGORIES } from '@/data/mockData';

export default function HomePage() {
  const trendingProducts = ALL_PRODUCTS.slice(0, 4);
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-container-margin py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-[700px] rounded-lg overflow-hidden flex flex-col justify-end p-12 group shadow-[0_50px_100px_rgba(171,53,0,0.1)]"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuClaNEtjpY1rFJz9yTiaa2NdDPl72oOnv7oe78Tfh8EBTlPesT6IMea4FjJJp92OCt6B7azg_9shusuex1srghZ_IvaERlEFR5DXng8nxPc3ELDH8vd7WRK9-SYgFyAeALrzJbsk3MzFLEEIsaha2b5C_1T8uZ9n99NmQt0LbI--V7b2EFochKtf594801GBiPNc8UyftFP730YYF4nUZEpH5wcD3C3G4VZZZ57A-8pNfJuxAMuzD5Ji_hnyV3LYfh1G42Nj9hQIWp8"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="The Summer Ethos"
          />
          <div className="absolute inset-0 hero-gradient" />
          <div className="relative z-10 max-w-2xl">
            <h1 className="font-display text-7xl md:text-8xl text-white mb-6 uppercase leading-[0.9]">
              The Summer <br /> Ethos
            </h1>
            <p className="font-sans text-lg text-white/90 mb-8 leading-relaxed">
              Discover the definitive collection that blurs the line between high-fashion couture and effortless coastal living. Crafted for the sun-seekers and the dreamers.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary hover:bg-on-primary-fixed-variant text-on-primary font-bold px-12 py-4 rounded-full uppercase tracking-wider transition-all scale-95 active:scale-100 hover:scale-[1.02]">
                Explore New Arrival
              </button>
              <button className="glass-panel text-white font-bold px-12 py-4 rounded-full uppercase tracking-wider transition-all scale-95 active:scale-100 hover:bg-white/10">
                Watch Film
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Category Bento Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-container-margin py-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {MOCK_CATEGORIES.map((cat, idx) => (
            <motion.div 
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-lg overflow-hidden h-[500px] cursor-pointer"
            >
              <img 
                src={cat.image}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt={cat.title}
              />
              <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-20" />
              <div className="absolute bottom-6 left-6 right-6 glass-panel p-6 rounded-lg flex justify-between items-center transform transition-transform duration-500 group-hover:translate-y-[-8px]">
                <div>
                  <span className="text-xs font-bold text-white/80 uppercase mb-1 block tracking-widest">{cat.label}</span>
                  <h3 className="font-display text-2xl text-white">{cat.title}</h3>
                </div>
                <ArrowUpRight className="text-white text-3xl group-hover:rotate-45 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="max-w-[1440px] mx-auto px-6 md:px-container-margin">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4 block">Trending Now</span>
              <h2 className="font-display text-5xl md:text-6xl">LATEST PIECES</h2>
            </div>
            <button className="text-sm font-bold text-secondary hover:text-primary transition-all flex items-center gap-2 group border-b border-transparent hover:border-primary pb-1">
              VIEW ALL PRODUCTS <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {trendingProducts.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link href={`/product/${product.id}`}>
                  <div className="relative aspect-[3/4] bg-white rounded-lg overflow-hidden mb-6">
                    <img 
                      src={product.image}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      alt={product.name}
                    />
                    <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
                      <Heart size={20} strokeWidth={1.5} />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <button className="w-full bg-primary text-on-primary font-bold py-3 rounded-lg uppercase text-xs tracking-widest hover:bg-on-primary-fixed-variant">
                        Quick Add
                      </button>
                    </div>
                  </div>
                </Link>
                <h4 className="text-xl font-display mb-1">{product.name}</h4>
                <div className="flex justify-between items-center">
                  <p className="text-on-surface-variant">${product.price.toFixed(2)}</p>
                  <div className="flex gap-2">
                    {product.colors?.map(c => (
                      <span key={c} className="w-3 h-3 rounded-full border border-outline" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-container-margin py-section-gap">
        <div className="bg-primary-container rounded-lg p-12 md:p-24 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h2 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase">Stay in the Sun</h2>
            <p className="text-lg text-white/90 mb-8 leading-relaxed">
              Join our inner circle for exclusive access to drop previews, early sales, and editorial stories from the Mediterranean.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="YOUR EMAIL ADDRESS"
                className="flex-1 bg-white border-none rounded-full px-8 py-4 focus:ring-2 focus:ring-primary shadow-lg font-semibold text-sm text-on-surface outline-none"
              />
              <button className="bg-on-primary-container text-white font-bold px-12 py-4 rounded-full uppercase tracking-wider hover:opacity-90 transition-all active:scale-95 shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-square relative z-10 hidden lg:block">
            <motion.img 
              whileHover={{ rotate: 5, scale: 1.05 }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBha9pN6h0Y6eGEZIcwHxDWa_It-fF8I7WoNwEyJeCJivNDyNOEhLkDubLfP_GfpUVNtghFxfRg_bdFKPOz3GVNlKA76vQvdaF2492sTZzcglbN7Y_A7u8txgpL2besR_BSLNkavg4mqQF8I-aUa_WCOTv9lsriF1TwHJgMvmfiIZIwj_4r9_XEMK6yFMSs5Aby5kJBbwBQoz2kX3zehaGJmfWOP5JtZ71DpDgqmmt1S8ufGnkbrEKwscQQsISZW5KJOUv5ql3iY3a1"
              className="w-full h-full object-cover rounded-lg shadow-2xl rotate-3"
              alt="Editorial"
            />
          </div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/20 blur-[100px] rounded-full" />
        </div>
      </section>
    </div>
  );
}
