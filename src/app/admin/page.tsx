'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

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

export default function AdminPage() {
  const [contactInfo, setContactInfo] = useState<ContactInfo>({ phone: '', address: '', email: '' });
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [announcementBar, setAnnouncementBar] = useState<AnnouncementBar>({ text: '', active: false });
  const [carouselImages, setCarouselImages] = useState<CarouselImage[]>([]);
  const [newPromotionText, setNewPromotionText] = useState('');
  const [editingPromotionId, setEditingPromotionId] = useState<string | null>(null);
  const [editingPromotionText, setEditingPromotionText] = useState('');
  const [newImageSrc, setNewImageSrc] = useState('');
  const [newImageAlt, setNewImageAlt] = useState('');
  const [editingImageId, setEditingImageId] = useState<string | null>(null);
  const [editingImageSrc, setEditingImageSrc] = useState('');
  const [editingImageAlt, setEditingImageAlt] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/login');
      const data = await res.json();
      if (!data.isAuthenticated) {
        router.push('/login');
      } else {
        setCheckingAuth(false);
        fetchData();
      }
    } catch (err) {
      router.push('/login');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/login', { method: 'DELETE' });
      router.push('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/data');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result: WebsiteData = await response.json();
      setContactInfo(result.contactInfo);
      setPromotions(result.promotions);
      setAnnouncementBar(result.announcementBar);
      setCarouselImages(result.carouselImages);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveData = async (dataToSave: WebsiteData) => {
    setMessage(null);
    setError(null);
    try {
      const response = await fetch('/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSave),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      setMessage('Data saved successfully!');
      fetchData();
    } catch (e: any) {
      setError(`Failed to save data: ${e.message}`);
    }
  };

  const handleContactInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContactInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSaveData({ contactInfo, promotions, announcementBar, carouselImages });
  };

  const handleAddPromotion = () => {
    if (newPromotionText.trim() === '') return;
    const newPromotion: Promotion = {
      id: Date.now().toString(),
      text: newPromotionText.trim(),
      active: true,
    };
    const updatedPromotions = [...promotions, newPromotion];
    setNewPromotionText('');
    handleSaveData({ contactInfo, promotions: updatedPromotions, announcementBar, carouselImages });
  };

  const handleEditPromotion = (id: string, text: string) => {
    setEditingPromotionId(id);
    setEditingPromotionText(text);
  };

  const handleSaveEditedPromotion = () => {
    if (editingPromotionId === null || editingPromotionText.trim() === '') return;
    const updatedPromotions = promotions.map((promo) =>
      promo.id === editingPromotionId ? { ...promo, text: editingPromotionText.trim() } : promo
    );
    setEditingPromotionId(null);
    setEditingPromotionText('');
    handleSaveData({ contactInfo, promotions: updatedPromotions, announcementBar, carouselImages });
  };

  const handleDeletePromotion = (id: string) => {
    const updatedPromotions = promotions.filter((promo) => promo.id !== id);
    handleSaveData({ contactInfo, promotions: updatedPromotions, announcementBar, carouselImages });
  };

  const handleTogglePromotionActive = (id: string) => {
    const updatedPromotions = promotions.map((promo) =>
      promo.id === id ? { ...promo, active: !promo.active } : promo
    );
    handleSaveData({ contactInfo, promotions: updatedPromotions, announcementBar, carouselImages });
  };

  const handleAnnouncementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSaveData({ contactInfo, promotions, announcementBar, carouselImages });
  };

  const handleAddImage = () => {
    if (newImageSrc.trim() === '' || newImageAlt.trim() === '') return;
    const newImage: CarouselImage = {
      id: Date.now().toString(),
      src: newImageSrc.trim(),
      alt: newImageAlt.trim(),
    };
    const updatedImages = [...carouselImages, newImage];
    setNewImageSrc('');
    setNewImageAlt('');
    handleSaveData({ contactInfo, promotions, announcementBar, carouselImages: updatedImages });
  };

  const handleEditImage = (id: string, src: string, alt: string) => {
    setEditingImageId(id);
    setEditingImageSrc(src);
    setEditingImageAlt(alt);
  };

  const handleSaveEditedImage = () => {
    if (editingImageId === null || editingImageSrc.trim() === '' || editingImageAlt.trim() === '') return;
    const updatedImages = carouselImages.map((img) =>
      img.id === editingImageId ? { ...img, src: editingImageSrc.trim(), alt: editingImageAlt.trim() } : img
    );
    setEditingImageId(null);
    setEditingImageSrc('');
    setEditingImageAlt('');
    handleSaveData({ contactInfo, promotions, announcementBar, carouselImages: updatedImages });
  };

  const handleDeleteImage = (id: string) => {
    const updatedImages = carouselImages.filter((img) => img.id !== id);
    handleSaveData({ contactInfo, promotions, announcementBar, carouselImages: updatedImages });
  };

  if (checkingAuth) return <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-700 text-2xl">جارٍ التحقق من تسجيل الدخول...</div>;
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-700 text-2xl">Loading admin data...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center bg-red-100 text-red-700 text-2xl">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <div className="w-full max-w-3xl flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800">Admin Panel</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-all"
        >
          تسجيل الخروج
        </button>
      </div>

      {message && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4 w-full max-w-3xl shadow-md" role="alert">{message}</div>}
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 w-full max-w-3xl shadow-md" role="alert">{error}</div>}

      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-3xl mb-10">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">Announcement Bar Management</h2>
        <form onSubmit={handleAnnouncementSubmit} className="space-y-6">
          <div>
            <label htmlFor="announcementText" className="block text-gray-700 text-lg font-semibold mb-2">Announcement Text:</label>
            <input
              type="text"
              id="announcementText"
              className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={announcementBar.text}
              onChange={(e) => setAnnouncementBar({ ...announcementBar, text: e.target.value })}
            />
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="announcementActive"
              checked={announcementBar.active}
              onChange={(e) => setAnnouncementBar({ ...announcementBar, active: e.target.checked })}
              className="w-6 h-6"
            />
            <label htmlFor="announcementActive" className="text-gray-700 text-lg font-semibold">Show Announcement Bar</label>
          </div>
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-200 w-full">Save Announcement</button>
        </form>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-3xl mb-10">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">Carousel Images Management</h2>
        <div className="space-y-4 mb-8">
          {carouselImages.map((img) => (
            <div key={img.id} className="border border-gray-200 p-5 rounded-lg bg-gray-50 shadow-sm">
              {editingImageId === img.id ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Image URL:</label>
                    <input
                      type="text"
                      value={editingImageSrc}
                      onChange={(e) => setEditingImageSrc(e.target.value)}
                      className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Alt Text:</label>
                    <input
                      type="text"
                      value={editingImageAlt}
                      onChange={(e) => setEditingImageAlt(e.target.value)}
                      className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    />
                  </div>
                  <button
                    onClick={handleSaveEditedImage}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition duration-200"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex-1 flex items-start gap-4">
                    <div className="w-32 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={img.src} 
                        alt={img.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg text-gray-800 font-medium">{img.alt}</p>
                      <p className="text-sm text-gray-500 break-all">{img.src}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEditImage(img.id, img.src, img.alt)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg text-sm transition duration-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteImage(img.id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition duration-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">Upload Image or Enter URL:</label>
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (file) {
                  try {
                    const formData = new FormData();
                    formData.append('file', file);
                    const res = await fetch('/api/upload', {
                      method: 'POST',
                      body: formData
                    });
                    const data = await res.json();
                    if (data.url) {
                      setNewImageSrc(data.url);
                    }
                  } catch (err) {
                    console.error('Upload error:', err);
                  }
                }
              }}
              className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 mb-3"
            />
            <label className="block text-gray-500 text-xs mb-2">Or enter a URL manually:</label>
            <input
              type="text"
              placeholder="e.g., /images/hero3.jpg"
              value={newImageSrc}
              onChange={(e) => setNewImageSrc(e.target.value)}
              className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">Image Alt Text:</label>
            <input
              type="text"
              placeholder="Describe the image"
              value={newImageAlt}
              onChange={(e) => setNewImageAlt(e.target.value)}
              className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200"
            />
          </div>
          <button onClick={handleAddImage} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-200 w-full">Add New Image</button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-3xl mb-10">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">Contact Information Management</h2>
        <form onSubmit={handleContactSubmit} className="space-y-6">
          <div>
            <label htmlFor="phone" className="block text-gray-700 text-lg font-semibold mb-2">Phone Number:</label>
            <input
              type="text"
              id="phone"
              name="phone"
              className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={contactInfo.phone}
              onChange={handleContactInfoChange}
            />
          </div>
          <div>
            <label htmlFor="address" className="block text-gray-700 text-lg font-semibold mb-2">Address:</label>
            <input
              type="text"
              id="address"
              name="address"
              className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={contactInfo.address}
              onChange={handleContactInfoChange}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-700 text-lg font-semibold mb-2">Contact Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={contactInfo.email}
              onChange={handleContactInfoChange}
            />
          </div>
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-200 w-full">Save Contact Info</button>
        </form>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-3xl">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">Promotions Management</h2>
        <div className="space-y-4 mb-8">
          {promotions.map((promo) => (
            <div key={promo.id} className="border border-gray-200 p-5 rounded-lg flex flex-col sm:flex-row justify-between items-center bg-gray-50 shadow-sm">
              {editingPromotionId === promo.id ? (
                <input
                  type="text"
                  value={editingPromotionText}
                  onChange={(e) => setEditingPromotionText(e.target.value)}
                  className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 sm:mr-4"
                />
              ) : (
                <p className={`flex-1 text-lg ${!promo.active ? 'line-through text-gray-500' : 'text-gray-800'}`}>{promo.text}</p>
              )}
              <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:mt-0">
                {editingPromotionId === promo.id ? (
                  <button
                    onClick={handleSaveEditedPromotion}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition duration-200"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEditPromotion(promo.id, promo.text)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg text-sm transition duration-200"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => handleTogglePromotionActive(promo.id)}
                  className={`font-bold py-2 px-4 rounded-lg text-sm transition duration-200 ${promo.active ? 'bg-gray-500 hover:bg-gray-600' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
                >
                  {promo.active ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => handleDeletePromotion(promo.id)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Enter new promotion text"
            value={newPromotionText}
            onChange={(e) => setNewPromotionText(e.target.value)}
            className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 sm:flex-1"
          />
          <button onClick={handleAddPromotion} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-200">Add New Promotion</button>
        </div>
      </div>
    </div>
  );
}
