import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Star, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {ProductData} from '../data/productData.'


export default function homePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => setCartCount((prev) => prev + 1);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-4">
              NEW DROP 2026
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Premium Everyday Tees built to last.
            </h1>
            <p className="text-lg text-slate-300 mb-8">
              Crafted from 100% heavyweight organic cotton. Designed with a structured boxy fit that holds its shape wash after wash.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition gap-2"
              >
                Shop Collection <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-slate-800 text-white font-semibold hover:bg-slate-700 transition"
              >
                View Fit Guide
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Featured Tees</h2>
            <p className="text-sm text-slate-500 mt-1">Explore our latest arrivals and top rated fits.</p>
          </div>
          <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 hidden sm:block">
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ProductData.map((product) => (
            <Link
            key={product.id}
            to={`/product/${product.id}`}
            >
            <div
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-md">
                  {product.tag}
                </span>
               
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-slate-900 text-sm line-clamp-1">{product.name}</h3>
                <p className="text-slate-500 text-sm mt-1">{product.price}</p>
                <button
                  onClick={addToCart}
                  className="mt-4 w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-indigo-600 transition"
                >
                  View
                </button>
              </div>
            </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}