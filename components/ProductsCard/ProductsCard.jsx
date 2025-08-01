"use client";

import Image from "next/image";
import { Info, ShoppingCart, X, CircleEllipsis } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ProductCard({ product, index }) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
      {/* Card with animation */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: index * 0.1,
          type: "spring",
        }}
        className="relative max-w-xs w-full overflow-hidden rounded-xl bg-white shadow-lg m-5 transition-transform hover:scale-[1.03] hover:shadow-2xl duration-300"
      >
        <a href="#" className="block relative h-60 rounded-t-xl overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded-t-xl"
            sizes="(max-width: 640px) 100vw, 20rem"
            priority
          />
        </a>

        {product.onSale && (
          <span className="absolute top-10 left-0 w-28 -translate-y-4 -translate-x-6 -rotate-45 bg-black text-center text-sm text-white font-semibold select-none">
            Sale
          </span>
        )}

        <div className="mt-4 px-6 pb-6">
          <a href="#" className="block">
            <h5 className="text-xl font-semibold tracking-tight text-slate-900 truncate">
              {product.name}
            </h5>
          </a>

          {/* Rating */}
          <div className="mt-3 mb-5 flex items-center">
            <span className="mr-2 rounded bg-yellow-200 px-3 py-0.5 text-xs font-semibold select-none">
              {product.rating.toFixed(1)}
            </span>
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                aria-hidden="true"
                className={`h-5 w-5 ${
                  i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l..."></path>
              </svg>
            ))}
          </div>

          {/* Price and Buttons */}
          <div className="flex items-center justify-between space-x-2">
            <p className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-3xl font-bold text-slate-900">${product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-slate-900 line-through ml-1">
                  ${product.originalPrice}
                </span>
              )}
            </p>

            <button
              onClick={() => setShowInfo(true)}
              className="rounded-md border border-slate-900 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100 transition flex items-center gap-1"
            >
              <Info className="w-4 h-4" />
              About
            </button>
          </div>
        </div>
      </motion.div>

      {/* Info Modal */}
      {showInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 px-4">
          <div className="relative bg-white rounded-xl shadow-2xl max-w-5xl w-full md:flex md:gap-10 p-6 md:p-10 overflow-auto max-h-[90vh]">
            <button
              onClick={() => setShowInfo(false)}
              className="cursor-pointer absolute top-4 right-4 p-1 rounded-full hover:bg-gray-200 transition"
            >
              <X className="h-6 w-6 text-slate-900" />
            </button>

            {/* Image */}
            <div className="relative w-full md:w-1/2 h-64 md:h-auto rounded-lg overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Info */}
            <div className="flex flex-col w-full md:w-1/2 mt-6 md:mt-0">
              <h2 className="text-4xl font-extrabold mb-4 text-slate-900">{product.name}</h2>

              <div className="flex items-center mb-6">
                <span className="mr-3 rounded bg-yellow-200 px-4 py-1 text-sm font-semibold select-none">
                  {product.rating.toFixed(1)}
                </span>
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    aria-hidden="true"
                    className={`h-7 w-7 ${
                      i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l..."></path>
                  </svg>
                ))}
              </div>

              <p className="text-gray-700 flex-grow leading-relaxed">
                {product.description || "No description available."}
              </p>

              <p className="mt-8 text-3xl font-bold text-slate-900">
                ${product.price}
                {product.originalPrice && (
                  <span className="text-lg font-normal line-through ml-4">
                    ${product.originalPrice}
                  </span>
                )}
              </p>

              <button className="cursor-pointer flex items-center justify-center rounded-md bg-slate-900 px-6 py-4 text-center w-80 text-lg font-medium text-white hover:bg-gray-700 gap-3 mt-10 transition">
                <ShoppingCart className="h-5 w-5" />
                Shop Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
