import React, { useState } from "react";
import { getGallery } from "../../services/storageService";

export const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const galleryItems = getGallery();

  const categories = ["All", "Campus", "Events", "Sports", "Cultural", "Science", "Students"];

  const filteredGallery = galleryItems.filter(
    item => selectedCategory === "All" || item.category === selectedCategory
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            Visual Highlights
          </span>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Photo & Media Gallery
          </h1>
          <p className="text-slate-600 text-sm">
            Explore glimpses of student life, annual functions, sports achievements, and campus infrastructure.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div key={item.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-xs border border-slate-200 aspect-4/3">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">{item.category}</span>
                <p className="text-xs font-bold text-white leading-snug">{item.title}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
