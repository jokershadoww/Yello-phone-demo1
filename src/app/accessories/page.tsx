'use client';

import Link from 'next/link';

export default function AccessoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-8 text-center">Phone Accessories</h1>
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <div className="text-center">
          <p className="text-2xl text-gray-600 mb-8">Coming soon! This page will be designed later.</p>
          <Link href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition">
            Back to Home
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}
