import { useState } from 'react';
import type { User } from 'firebase/auth';
import { Calendar, Lock, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import type { GalleryCategory, GalleryPhotoRecord } from '../lib/types';
import { GalleryAdminPanel } from '../components/GalleryAdminPanel';
import { SafeImage } from '../components/SafeImage';

interface GalleryPageProps {
  photos: GalleryPhotoRecord[];
  loading: boolean;
  galleryMode: 'firestore' | 'starter';
  user: User | null;
  onSelectPhoto: (photo: GalleryPhotoRecord) => void;
  onRefreshGallery: () => Promise<void>;
}

type FilterCategory = 'All' | GalleryCategory;
const FILTERS: FilterCategory[] = ['All', 'Residential', 'Commercial', 'Interiors', 'Site Progress'];

export function GalleryPage({
  photos,
  loading,
  galleryMode,
  user,
  onSelectPhoto,
  onRefreshGallery,
}: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [adminOpen, setAdminOpen] = useState(false);

  const visiblePhotos =
    activeFilter === 'All'
      ? photos
      : photos.filter((photo) => photo.category === activeFilter);

  return (
    <div>
      {/* Header band */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#FF9A56] tracking-wide mb-3">
              Project Gallery · {BRAND_INFO.legalEntity}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
              Completed works, interiors &amp; live site progress
            </h1>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Browse residential builds, commercial spaces, turnkey interiors, and active structural progress across Greater Noida West.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            className="inline-flex items-center gap-2 border border-white/30 bg-white/10 text-white px-4 py-2.5 text-xs font-semibold hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Lock className="w-3.5 h-3.5 text-[#FF9A56]" aria-hidden="true" />
            Admin / Upload Photos
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
        {/* Category Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E4DFD5]">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F0EA] border border-[#E4DFD5]">
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#4F4D47] hover:text-[#0B1F3A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#6E6A61] tabular-nums">
            Showing {visiblePhotos.length} {visiblePhotos.length === 1 ? 'photo' : 'photos'}
          </p>
        </div>

        {/* Loading state */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-white border border-[#E4DFD5] overflow-hidden">
                <div className="aspect-[4/3] bg-[#F3F0EA]" />
                <div className="p-5 space-y-2">
                  <div className="h-3 w-1/3 bg-[#F3F0EA]" />
                  <div className="h-5 w-3/4 bg-[#F3F0EA]" />
                  <div className="h-3 w-1/2 bg-[#F3F0EA]" />
                </div>
              </div>
            ))}
          </div>
        ) : visiblePhotos.length === 0 ? (
          <div className="bg-white border border-[#E4DFD5] p-12 text-center">
            <p className="text-base font-semibold text-[#0B1F3A] mb-2">
              No photos in {activeFilter} yet
            </p>
            <p className="text-sm text-[#4F4D47]">
              Select another category or sign in via Admin / Upload Photos to publish new project images.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(photo)}
                className="group text-left bg-white border border-[#E4DFD5] overflow-hidden transition-colors hover:border-[#F36F21] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36F21]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F3F0EA]">
                  <SafeImage
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#6E6A61] mb-1.5">
                    {photo.category}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#0B1F3A] mb-2 leading-snug">
                    {photo.title}
                  </h2>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#4F4D47]">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#F36F21] shrink-0" aria-hidden="true" />
                      <span className="truncate">{photo.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0 tabular-nums text-[#6E6A61]">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {photo.date}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      <GalleryAdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        user={user}
        galleryPhotos={photos}
        galleryMode={galleryMode}
        onRefreshGallery={onRefreshGallery}
      />
    </div>
  );
}
