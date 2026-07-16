'use client';

import Image from "next/image";
import { useEffect, useState } from 'react';

interface ContactInfo {
  phone: string;
  address: string;
  email: string;
}

interface Promotion {
  id: string;
  text: string;
  active: boolean;
}

interface AnnouncementBar {
  text: string;
  active: boolean;
}

interface CarouselImage {
  id: string;
  src: string;
  alt: string;
}

interface WebsiteData {
  contactInfo: ContactInfo;
  promotions: Promotion[];
  announcementBar: AnnouncementBar;
  carouselImages: CarouselImage[];
}

export default function Home() {
  const [data, setData] = useState<WebsiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/data');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result: WebsiteData = await response.json();
        setData(result);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    if (!data || data.carouselImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % data.carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [data]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 to-yellow-600 text-white text-2xl">Loading...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-400 to-red-600 text-white text-2xl">Error: {error}</div>;
  if (!data) return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-600 text-white text-2xl">No data found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center font-sans text-gray-800">
      {data.announcementBar.active && (
        <div className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 text-center text-lg font-semibold shadow-md">
          <span className="animate-pulse">{data.announcementBar.text}</span>
        </div>
      )}

      <main className="flex flex-col items-center w-full">
        {data.carouselImages.length > 0 && (
          <section className="w-full max-w-6xl mx-auto my-8 px-4">
            <div className="relative w-full h-96 overflow-hidden rounded-2xl shadow-2xl">
              {data.carouselImages.map((img, index) => (
                <div
                  key={img.id}
                  className={`absolute inset-0 transition-opacity duration-500 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              ))}
              {data.carouselImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev - 1 + data.carouselImages.length) % data.carouselImages.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % data.carouselImages.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                  >
                    →
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {data.carouselImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        <section className="w-full max-w-6xl mx-auto px-4 py-8">
          <div className="text-center mb-12">
            <p className="text-4xl font-bold text-gray-800">Phone Repair • Activations • Accessories</p>
            <p className="text-2xl mt-2 text-gray-600">And More</p>
          </div>

          <section className="mb-10">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-gray-800 mb-2">Best Prices in Buffalo <span role="img" aria-label="buffalo">🦬</span></h2>
              <div className="w-32 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="group relative bg-gradient-to-br from-yellow-400 to-orange-500 p-1 rounded-2xl shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="bg-white p-8 rounded-2xl h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-10 h-10 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-xl font-bold text-gray-800 text-center">Free Phone Inspection</p>
                </div>
              </div>
              
              <div className="group relative bg-gradient-to-br from-green-400 to-emerald-500 p-1 rounded-2xl shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="bg-white p-8 rounded-2xl h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-xl font-bold text-gray-800 text-center">Free Phone Cleaning</p>
                </div>
              </div>
              
              <div className="group relative bg-gradient-to-br from-blue-400 to-indigo-500 p-1 rounded-2xl shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="bg-white p-8 rounded-2xl h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-xl font-bold text-gray-800 text-center">Fast & Reliable Service</p>
                </div>
              </div>
              
              <div className="group relative bg-gradient-to-br from-purple-400 to-pink-500 p-1 rounded-2xl shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <div className="bg-white p-8 rounded-2xl h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-xl font-bold text-gray-800 text-center">Dedicated Fast Service</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <div className="text-center mb-8">
              <h3 className="text-4xl font-bold text-gray-800 mb-2">Contact Us</h3>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center border-t-4 border-blue-500">
                <div className="text-5xl mb-4">📞</div>
                <p className="font-bold text-blue-800 text-2xl mb-2">{data.contactInfo.phone}</p>
                <p className="text-gray-700">Call for a Free Quote</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center border-t-4 border-blue-500">
                <div className="text-5xl mb-4">📍</div>
                <p className="font-bold text-blue-800 text-xl mb-2">{data.contactInfo.address}</p>
                <p className="text-gray-700">Visit Our Store</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center border-t-4 border-blue-500">
                <div className="text-5xl mb-4">📧</div>
                <p className="font-bold text-blue-800 text-xl mb-2">{data.contactInfo.email}</p>
                <p className="text-gray-700">Send us an Email</p>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <div className="text-center mb-8">
              <h3 className="text-4xl font-bold text-yellow-700 mb-2">Special Offers & News</h3>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 mx-auto rounded-full"></div>
            </div>
            <div id="promotions-area" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.promotions.length > 0 ? (
                data.promotions.filter(promo => promo.active).map((promo) => (
                  <div key={promo.id} className="p-8 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-yellow-500">
                    <div className="text-3xl mb-3">🎉</div>
                    <p className="text-lg text-gray-800 font-semibold">{promo.text}</p>
                  </div>
                ))
              ) : (
                <div className="col-span-full p-8 bg-yellow-50 rounded-xl shadow-lg text-center">
                  <div className="text-4xl mb-3">📢</div>
                  <p className="text-lg text-gray-800 font-medium">No active promotions at the moment. Stay tuned for amazing deals!</p>
                </div>
              )}
            </div>
          </section>
        </section>
      </main>

      <footer className="w-full bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-center text-white shadow-inner">
        <p className="text-xl font-semibold mb-2">&copy; {new Date().getFullYear()} Yellow Phone. All rights reserved.</p>
        <p className="text-gray-300">Designed with care by Yellow Phone Team</p>
      </footer>
    </div>
  );
}
