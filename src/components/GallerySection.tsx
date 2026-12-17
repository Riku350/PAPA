import React, { useEffect, useState } from 'react';
import { Image as ImageIcon, Maximize2, X } from 'lucide-react';
import type { GalleryCategory, GalleryPhoto } from '../types';

interface GallerySectionProps {
  photos: GalleryPhoto[];
  loading?: boolean;
}

const GALLERY_CATEGORIES: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'सभी फोटो' },
  { id: 'shop', label: 'राशन दुकान' },
  { id: 'distribution', label: 'राशन वितरण' },
  { id: 'grains', label: 'गेहूँ व चावल' },
  { id: 'public_service', label: 'जन सेवा' },
  { id: 'events', label: 'कार्यक्रम' },
];

export const GallerySection: React.FC<GallerySectionProps> = ({ photos, loading = false }) => {
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const visiblePhotos = photos
    .filter((p) => p.isPublished)
    .filter((p) => filter === 'all' || p.category === filter);

  return (
    <section id="gallery" className="py-12 sm:py-16 border-t border-green-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-green-800">
              <ImageIcon className="w-4 h-4 shrink-0" />
              <span>फोटो गैलरी</span>
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
              दुकान, अनाज और सेवा गतिविधियां
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-green-50/60 rounded-xl border border-green-100">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  filter === cat.id
                    ? 'bg-green-700 text-white'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl bg-green-50 animate-pulse" />
            ))}
          </div>
        ) : visiblePhotos.length === 0 ? (
          <div className="rounded-2xl border border-green-100 bg-green-50/30 p-8 text-center">
            <ImageIcon className="w-8 h-8 text-green-700 mx-auto" />
            <p className="mt-2 text-base font-semibold text-slate-800">
              इस श्रेणी में अभी कोई फोटो उपलब्ध नहीं है।
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePhotos.map((photo) => {
              const failed = !!brokenIds[photo.id];
              const categoryLabel =
                GALLERY_CATEGORIES.find((c) => c.id === photo.category)?.label || 'गैलरी';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  className="group text-left rounded-2xl border border-green-100 bg-white overflow-hidden hover:border-green-300 transition-colors focus-visible:outline-2 focus-visible:outline-green-700"
                >
                  <div className="relative aspect-[4/3] w-full bg-green-50 overflow-hidden">
                    {!failed ? (
                      <img
                        src={photo.imageUrl}
                        alt={photo.titleHi}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenIds((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-green-50 to-emerald-100">
                        <ImageIcon className="w-9 h-9 text-green-700" />
                        <span className="mt-2 text-sm font-semibold text-slate-800">
                          {photo.titleHi}
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-slate-950/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="text-xs font-medium text-green-800">
                      <span>{categoryLabel}</span>
                      {photo.titleEn && (
                        <>
                          <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                          <span className="text-slate-500">{photo.titleEn}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900 leading-snug">
                      {photo.titleHi}
                    </h3>
                    {photo.captionHi && (
                      <p className="mt-1 text-sm text-slate-600 line-clamp-2">{photo.captionHi}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.titleHi}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-green-100"
          >
            <div className="relative bg-slate-950 max-h-[70vh] flex items-center justify-center">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.titleHi}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="बंद करें"
                className="absolute top-3 right-3 min-h-[44px] min-w-[44px] rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">{activePhoto.titleHi}</h3>
              {activePhoto.captionHi && (
                <p className="mt-1.5 text-sm sm:text-base text-slate-600">{activePhoto.captionHi}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
