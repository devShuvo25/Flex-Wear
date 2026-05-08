'use client';

import { ArrowRight, Heart } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ALL_PRODUCTS } from '@/data/mockData';

export default function CollectionPage() {
  const collectionProducts = ALL_PRODUCTS.filter(product => product.category === 'Collection');
  
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-container-margin py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-6xl md:text-7xl text-on-surface mb-6 uppercase">
            The SS24 Series
          </h1>
          <p className="text-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
            Our most experimental silhouettes, pushing the boundaries of traditional tailoring with Mediterranean influences.
          </p>
        </motion.div>
      </section>

      {/* Product Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-container-margin pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
          {collectionProducts.map((product, idx) => (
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
        
        {collectionProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-on-surface-variant text-lg">No products found in this collection.</p>
          </div>
        )}
      </section>
    </div>
  );
}
