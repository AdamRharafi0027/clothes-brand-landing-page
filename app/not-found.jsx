'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col justify-center items-center bg-white px-4 text-center"
    >
      <h1 className="text-9xl font-bold text-black mb-4">404</h1>
      <p className="text-gray-600 text-lg mb-6">Oops! The page you're looking for doesn't exist.</p>
      <Link
        href="/"
        className="mt-4 inline-block px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
      >
        Go Home
      </Link>
    </motion.div>
  );
}
