import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { SafeImage } from './components/SafeImage';
import { STARTER_GALLERY_PHOTOS } from './data/brandData';
import { fetchGalleryPhotos } from './lib/dataService';
import { auth, testConnection } from './lib/firebase';
import type { EnquiryServiceType, GalleryPhotoRecord, PageRoute } from './lib/types';
import { AboutPage } from './pages/AboutPage';
import { CareerPage } from './pages/CareerPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';

const VALID_ROUTES: PageRoute[] = ['home', 'about', 'services', 'gallery', 'career', 'contact'];

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  return VALID_ROUTES.includes(hash as PageRoute) ? (hash as PageRoute) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(parseRouteFromHash);
  const [preselectedService, setPreselectedService] = useState<EnquiryServiceType>('Construction');
  const [user, setUser] = useState<User | null>(null);

  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhotoRecord[]>(STARTER_GALLERY_PHOTOS);
  const [galleryLoading, setGalleryLoading] = useState(true);
  const [galleryMode, setGalleryMode] = useState<'firestore' | 'starter'>('starter');

  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhotoRecord | null>(null);

  const refreshGallery = useCallback(async () => {
    setGalleryLoading(true);
    try {
      const result = await fetchGalleryPhotos();
      setGalleryPhotos(result.photos);
      setGalleryMode(result.mode);
    } catch (err) {
      console.error('Falling back to starter gallery:', err);
      setGalleryPhotos(STARTER_GALLERY_PHOTOS);
      setGalleryMode('starter');
    } finally {
      setGalleryLoading(false);
    }
  }, []);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsub;
  }, []);

  useEffect(() => {
    void refreshGallery();
  }, [refreshGallery]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      } else if (e.key === 'ArrowRight') {
        const idx = galleryPhotos.findIndex((p) => p.id === selectedPhoto.id);
        if (idx !== -1) setSelectedPhoto(galleryPhotos[(idx + 1) % galleryPhotos.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = galleryPhotos.findIndex((p) => p.id === selectedPhoto.id);
        if (idx !== -1) {
          setSelectedPhoto(
            galleryPhotos[(idx - 1 + galleryPhotos.length) % galleryPhotos.length]
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto, galleryPhotos]);

  const navigate = (page: PageRoute) => {
    setActivePage(page);
    window.location.hash = `#${page}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRequestQuote = (service: EnquiryServiceType) => {
    setPreselectedService(service);
    navigate('contact');
  };

  const lightboxIndex = selectedPhoto
    ? galleryPhotos.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  return (
    <ErrorBoundary>
      <Layout activePage={activePage} onNavigate={navigate}>
        {activePage === 'home' && (
          <HomePage
            galleryPhotos={galleryPhotos}
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
            onSelectPhoto={setSelectedPhoto}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'services' && (
          <ServicesPage onRequestQuote={handleRequestQuote} />
        )}
        {activePage === 'gallery' && (
          <GalleryPage
            photos={galleryPhotos}
            loading={galleryLoading}
            galleryMode={galleryMode}
            user={user}
            onSelectPhoto={setSelectedPhoto}
            onRefreshGallery={refreshGallery}
          />
        )}
        {activePage === 'career' && <CareerPage />}
        {activePage === 'contact' && (
          <ContactPage preselectedService={preselectedService} />
        )}
      </Layout>

      {/* Shared Gallery Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/90 backdrop-blur-xs p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPhoto(null);
          }}
        >
          <div className="relative max-w-5xl w-full bg-[#FAF9F6] border border-[#27436B] overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 inline-flex items-center justify-center bg-[#0B1F3A]/85 text-white hover:bg-[#0B1F3A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#0B1F3A] aspect-[16/10] max-h-[68vh] w-full flex items-center justify-center overflow-hidden">
              <SafeImage
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
              />
              {galleryPhotos.length > 1 && lightboxIndex !== -1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedPhoto(
                        galleryPhotos[
                          (lightboxIndex - 1 + galleryPhotos.length) % galleryPhotos.length
                        ]
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-[#0B1F3A]/80 text-white hover:bg-[#0B1F3A] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setSelectedPhoto(galleryPhotos[(lightboxIndex + 1) % galleryPhotos.length])
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-[#0B1F3A]/80 text-white hover:bg-[#0B1F3A] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 bg-white flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-t border-[#E4DFD5]">
              <div className="space-y-1.5">
                <p className="text-xs text-[#6E6A61] tabular-nums">
                  {selectedPhoto.category} · {selectedPhoto.date}
                </p>
                <h2 id="lightbox-title" className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  {selectedPhoto.title}
                </h2>
                {selectedPhoto.description && (
                  <p className="text-sm text-[#4F4D47] max-w-2xl leading-relaxed">
                    {selectedPhoto.description}
                  </p>
                )}
              </div>
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1F3A] shrink-0">
                <MapPin className="w-4 h-4 text-[#F36F21]" aria-hidden="true" />
                {selectedPhoto.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </ErrorBoundary>
  );
}
