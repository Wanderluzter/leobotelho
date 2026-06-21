'use client';

import { useState } from 'react';

interface GalleryImage {
  id: string;
  title: string;
  src: string;
  category: string;
}

const images: GalleryImage[] = [
  { id: '1', title: 'Mountain Vista', src: '/gallery/1.jpg', category: 'landscapes' },
  { id: '2', title: 'City Lights', src: '/gallery/2.jpg', category: 'urban' },
  { id: '3', title: 'Ocean Sunset', src: '/gallery/3.jpg', category: 'nature' },
  { id: '4', title: 'Desert Dunes', src: '/gallery/4.jpg', category: 'landscapes' },
  { id: '5', title: 'Forest Path', src: '/gallery/5.jpg', category: 'nature' },
  { id: '6', title: 'Architecture', src: '/gallery/6.jpg', category: 'urban' },
];

const categories = ['all', 'landscapes', 'nature', 'urban'];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filteredImages =
    selectedCategory === 'all'
      ? images
      : images.filter((img) => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Gallery</h1>
          <p className="text-gray-400 text-lg">
            Curated moments from around the world
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded uppercase text-sm font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <button
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer"
            >
              <div className="bg-gray-700 w-full h-full flex items-center justify-center">
                <span className="text-gray-500">{image.title}</span>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-4">
                <h3 className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  {image.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gray-800 rounded-lg aspect-video flex items-center justify-center relative">
                <span className="text-gray-500">{selectedImage.src}</span>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl"
                >
                  ✕
                </button>
              </div>
              <div className="mt-4 text-center">
                <h2 className="text-xl font-semibold text-white">{selectedImage.title}</h2>
                <p className="text-gray-400 mt-2 capitalize">{selectedImage.category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
