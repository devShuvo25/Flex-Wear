'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Heart, ShoppingBag, Minus, Plus, Star } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ALL_PRODUCTS } from '@/data/mockData';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  
  const product = ALL_PRODUCTS.find(p => p.id === productId);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-on-surface mb-4">Product Not Found</h1>
          <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const relatedProducts = ALL_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    // Add to cart logic here
    console.log('Added to cart:', { product, selectedColor, selectedSize, quantity });
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-container-margin py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors">
            Home
          </Link>
          <span className="mx-2 text-on-surface-variant">/</span>
          <Link href={`/${product.category.toLowerCase()}`} className="text-on-surface-variant hover:text-primary transition-colors">
            {product.category}
          </Link>
          <span className="mx-2 text-on-surface-variant">/</span>
          <span className="text-on-surface">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="aspect-[3/4] bg-white rounded-lg overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h1 className="font-display text-4xl text-on-surface mb-2">{product.name}</h1>
              <p className="text-2xl text-on-surface-variant">${product.price.toFixed(2)}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < 4 ? 'fill-primary text-primary' : 'text-outline-variant'}
                  />
                ))}
              </div>
              <span className="text-sm text-on-surface-variant">(4.0) · 24 reviews</span>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-on-surface mb-3">Color</h3>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color ? 'border-primary scale-110' : 'border-outline'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            <div>
              <h3 className="text-sm font-medium text-on-surface mb-3">Size</h3>
              <div className="grid grid-cols-3 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-4 border rounded-lg transition-all ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-sm font-medium text-on-surface mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-outline-variant flex items-center justify-center hover:border-primary transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-outline-variant flex items-center justify-center hover:border-primary transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-primary hover:bg-on-primary-fixed-variant text-on-primary font-bold py-3 rounded-lg uppercase tracking-wider transition-all scale-95 active:scale-100 hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>
              <button className="w-12 h-12 rounded-lg border border-outline-variant flex items-center justify-center hover:border-primary transition-colors">
                <Heart size={20} />
              </button>
            </div>

            {/* Product Description */}
            <div className="border-t border-outline-variant pt-6">
              <h3 className="text-sm font-medium text-on-surface mb-3">Description</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Experience Mediterranean luxury with this exquisite piece from our latest collection. 
                Crafted with premium materials and attention to detail, this item embodies the 
                perfect balance between contemporary design and timeless elegance.
              </p>
            </div>

            {/* Product Details */}
            <div className="border-t border-outline-variant pt-6">
              <h3 className="text-sm font-medium text-on-surface mb-3">Details</h3>
              <ul className="space-y-2 text-sm text-on-surface-variant">
                <li>• Premium quality materials</li>
                <li>• Handcrafted in Italy</li>
                <li>• Dry clean only</li>
                <li>• Model is 6'0" and wearing size M</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-display text-3xl text-on-surface mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {relatedProducts.map((relatedProduct, idx) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <Link href={`/product/${relatedProduct.id}`}>
                    <div className="relative aspect-[3/4] bg-white rounded-lg overflow-hidden mb-4">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
                        <Heart size={16} strokeWidth={1.5} />
                      </button>
                    </div>
                  </Link>
                  <h4 className="text-lg font-display mb-1">{relatedProduct.name}</h4>
                  <p className="text-on-surface-variant">${relatedProduct.price.toFixed(2)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
