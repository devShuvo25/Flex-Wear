'use client';

import { useState } from 'react';
import { User, ShoppingBag, Heart, Package, LogOut, Edit2, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('orders');

  const mockOrders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 580.00,
      items: 2
    },
    {
      id: 'ORD-002', 
      date: '2024-01-10',
      status: 'Processing',
      total: 285.00,
      items: 1
    }
  ];

  const mockWishlist = [
    {
      id: '1',
      name: 'Oxford Linen Shirt',
      price: 280,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDx1Jjsl_xUy1I1YSXyeKjHXvP0Q84e_0dWPWLV3pUpnmc8H6LpIhR0iHXxJbhLU_MnfuvYM2XXxF0Lm5uIvfd4K2R1KBr1z0gG_G5MbBzHvYsYqhRZUISryczGgskbvj8ugmqHuJ3KnMXmk0zkat5Wv803g_9nuCy7A3Ax28qejYhESYsgK9he8iD54J_XT1KsjVp6IuPwNruLLY19XuK65gEvH_vf_AVkBSiB0KZQPMzCWmXXrRz7iYEaYWJ1YlcGzzZX9vQNH2Iy'
    },
    {
      id: '3',
      name: 'Iconic Heavy Tee',
      price: 110,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBzA8E43y2HAyQ7RDivtm155kThsE06Ice-wqBzU6HOoo0F3M7RcwNeAvJ3xuHcDKMThzd6ACabbYF3S5c5q4J3klF1lzyDKUdLdofu-6WxBHjROaCrXcrNCO_SvbZzBHv6qseKkEci4WEu92OafH1JQWzHlQzTBZj2ULCam510-izh72b6N12tvhNcTZwvtN1Wu3B-Ji24KKSQAQOiafZ0CSBAfsOrZFVm01nFXNEg9A6wMoPSdbNx26_GSX9rnrXiiwPOWX1Z_YS'
    }
  ];

  const tabs = [
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'account', label: 'Account Details', icon: User }
  ];

  return (
    <div className="pt-20 min-h-screen bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-6 md:px-container-margin py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-display text-4xl text-on-surface mb-2">My Account</h1>
          <p className="text-on-surface-variant">Manage your profile and orders</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <User size={32} className="text-on-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-on-surface">John Doe</h3>
                  <p className="text-sm text-on-surface-variant">john.doe@email.com</p>
                </div>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>

              <button className="w-full flex items-center gap-3 px-4 py-3 mt-4 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <LogOut size={20} />
                <span className="font-medium">Sign Out</span>
              </button>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-lg p-6">
              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="font-display text-2xl text-on-surface">Order History</h2>
                    <Link href="/shop" className="text-primary hover:text-primary/80 transition-colors font-medium">
                      Continue Shopping
                    </Link>
                  </div>

                  {mockOrders.length > 0 ? (
                    <div className="space-y-4">
                      {mockOrders.map((order) => (
                        <div key={order.id} className="border border-outline-variant rounded-lg p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium text-on-surface mb-1">{order.id}</h3>
                              <p className="text-sm text-on-surface-variant mb-2">
                                {new Date(order.date).toLocaleDateString()} · {order.items} items
                              </p>
                              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                order.status === 'Delivered' 
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {order.status}
                              </span>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-on-surface">${order.total.toFixed(2)}</p>
                              <button className="text-primary hover:text-primary/80 transition-colors text-sm font-medium mt-1">
                                View Details
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Package size={48} className="mx-auto text-outline-variant mb-4" />
                      <p className="text-on-surface-variant mb-4">No orders yet</p>
                      <Link href="/shop" className="text-primary hover:text-primary/80 transition-colors font-medium">
                        Start Shopping
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Wishlist Tab */}
              {activeTab === 'wishlist' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="font-display text-2xl text-on-surface">My Wishlist</h2>
                    <span className="text-sm text-on-surface-variant">
                      {mockWishlist.length} items
                    </span>
                  </div>

                  {mockWishlist.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {mockWishlist.map((item) => (
                        <div key={item.id} className="group">
                          <div className="relative aspect-[3/4] bg-white rounded-lg overflow-hidden mb-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500">
                              <Heart size={16} strokeWidth={1.5} className="fill-current" />
                            </button>
                          </div>
                          <h4 className="font-medium text-on-surface mb-1">{item.name}</h4>
                          <p className="text-on-surface-variant">${item.price.toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Heart size={48} className="mx-auto text-outline-variant mb-4" />
                      <p className="text-on-surface-variant mb-4">Your wishlist is empty</p>
                      <Link href="/shop" className="text-primary hover:text-primary/80 transition-colors font-medium">
                        Browse Products
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Account Details Tab */}
              {activeTab === 'account' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="font-display text-2xl text-on-surface">Account Details</h2>
                    <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium">
                      <Edit2 size={16} />
                      Edit Profile
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-medium text-on-surface mb-3">Personal Information</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-on-surface-variant mb-1">First Name</label>
                            <input
                              type="text"
                              defaultValue="John"
                              className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                              readOnly
                            />
                          </div>
                          <div>
                            <label className="block text-sm text-on-surface-variant mb-1">Last Name</label>
                            <input
                              type="text"
                              defaultValue="Doe"
                              className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                              readOnly
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm text-on-surface-variant mb-1">Email Address</label>
                          <input
                            type="email"
                            defaultValue="john.doe@email.com"
                            className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                            readOnly
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-on-surface mb-3">Default Shipping Address</h3>
                      <div className="bg-surface-container-low rounded-lg p-4">
                        <p className="text-on-surface">John Doe</p>
                        <p className="text-on-surface-variant">123 Fashion Street</p>
                        <p className="text-on-surface-variant">New York, NY 10001</p>
                        <p className="text-on-surface-variant">United States</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-on-surface mb-3">Preferences</h3>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3">
                          <input type="checkbox" defaultChecked className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary" />
                          <span className="text-on-surface-variant">Email notifications for orders</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="checkbox" defaultChecked className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary" />
                          <span className="text-on-surface-variant">Newsletter and promotions</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
