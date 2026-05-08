'use client';

import { motion } from 'framer-motion';

export default function LookbookPage() {
  const lookbookImages = [
    {
      id: 1,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClaNEtjpY1rFJz9yTiaa2NdDPl72oOnv7oe78Tfh8EBTlPesT6IMea4FjJJp92OCt6B7azg_9shusuex1srghZ_IvaERlEFR5DXng8nxPc3ELDH8vd7WRK9-SYgFyAeALrzJbsk3MzFLEEIsaha2b5C_1T8uZ9n99NmQt0LbI--V7b2EFochKtf594801GBiPNc8UyftFP730YYF4nUZEpH5wcD3C3G4VZZZ57A-8pNfJuxAMuzD5Ji_hnyV3LYfh1G42Nj9hQIWp8',
      title: 'Summer Ethos',
      description: 'Coastal elegance meets modern minimalism'
    },
    {
      id: 2,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBha9pN6h0Y6eGEZIcwHxDWa_It-fF8I7WoNwEyJeCJivNDyNOEhLkDubLfP_GfpUVNtghFxfRg_bdFKPOz3GVNlKA76vQvdaF2492sTZzcglbN7Y_A7u8txgpL2besR_BSLNkavg4mqQF8I-aUa_WCOTv9lsriF1TwHJgMvmfiIZIwj_4r9_XEMK6yFMSs5Aby5kJBbwBQoz2kX3zehaGJmfWOP5JtZ71DpDgqmmt1S8ufGnkbrEKwscQQsISZW5KJOUv5ql3iY3a1',
      title: 'Mediterranean Dreams',
      description: 'Fluid silhouettes inspired by seaside landscapes'
    },
    {
      id: 3,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTwTP8aI62TbIfMBCT4PB4vz8vNH9tSHtyTKKVg9fYMMJf1DK2Un4uKz43bB65CxPkpSS6p2HiuYpWJrLiYzaYvAO9l8pbaHWbnScWLAmfGSOW70X80nBgQqoSGqYF5VS4tACmBSFR2YRBKuXmcBBp1gG46w24Zj13NIhr8VLp5yI15o5IfcM8QkbOfGq6oweynktGJo8Aj5WZoVBVbJb3OJNv97nh8Q2ZLtQyh0YE0WxUoBctGuUwTiuDfnTmqUVZLqzk5PMcQtaw',
      title: 'Urban Coastal',
      description: 'Where city sophistication meets beachside relaxation'
    }
  ];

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
            Lookbook
          </h1>
          <p className="text-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
            Explore our visual stories through curated editorial shoots that capture the essence of Mediterranean luxury.
          </p>
        </motion.div>
      </section>

      {/* Lookbook Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-container-margin pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
          {lookbookImages.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-lg"
            >
              <div className="aspect-[4/5] relative">
                <img 
                  src={item.image}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-display text-3xl text-white mb-2">{item.title}</h3>
                  <p className="text-white/90 text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="max-w-[1440px] mx-auto px-6 md:px-container-margin text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl text-on-surface mb-6 uppercase">
              Get the Look
            </h2>
            <p className="text-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
              Shop the pieces featured in our latest editorial and bring Mediterranean elegance to your wardrobe.
            </p>
            <button className="bg-primary hover:bg-on-primary-fixed-variant text-on-primary font-bold px-12 py-4 rounded-full uppercase tracking-wider transition-all scale-95 active:scale-100 hover:scale-[1.02]">
              Shop Collection
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
