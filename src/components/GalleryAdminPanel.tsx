import { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { signInWithPopup, signOut } from 'firebase/auth';
import {
  ArrowDown,
  ArrowUp,
  Database,
  FileText,
  ImagePlus,
  Lock,
  LogOut,
  Mail,
  Pencil,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { IMAGES } from '../data/brandData';
import {
  addGalleryPhoto,
  deleteGalleryPhoto,
  fetchAdminApplications,
  fetchAdminEnquiries,
  formatFirestoreDate,
  seedStarterGalleryToFirestore,
  swapGalleryPhotoOrder,
  updateApplicationStatus,
  updateEnquiryStatus,
  updateGalleryPhoto,
  uploadGalleryImageFile,
} from '../lib/dataService';
import {
  auth,
  getFirebaseRuntimeSummary,
  googleProvider,
  isAuthorizedAdminEmail,
  PRIMARY_ADMIN_EMAIL,
} from '../lib/firebase';
import { FIELD_LIMITS } from '../lib/types';
import type {
  EnquiryRecord,
  GalleryCategory,
  GalleryPhotoRecord,
  JobApplicationRecord,
} from '../lib/types';
import { SafeImage } from './SafeImage';

interface GalleryAdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  galleryPhotos: GalleryPhotoRecord[];
  galleryMode: 'firestore' | 'starter';
  onRefreshGallery: () => Promise<void>;
}

const CATEGORIES: GalleryCategory[] = [
  'Residential',
  'Commercial',
  'Interiors',
  'Site Progress',
];

const SAMPLE_PRESETS = [
  { label: 'Commercial Courtyard', url: IMAGES.hero },
  { label: 'Residential Villa', url: IMAGES.residential },
  { label: 'Commercial Office', url: IMAGES.commercial },
  { label: 'Luxury Living Room', url: IMAGES.interiorLiving },
  { label: 'Modular Kitchen', url: IMAGES.interiorKitchen },
  { label: 'Site Progress RCC', url: IMAGES.siteProgress },
];

type AdminTab = 'photos' | 'enquiries' | 'applications' | 'setup';

const CONFIGURED_PIN = (import.meta.env.VITE_ADMIN_PIN as string | undefined)?.trim() || '2026';

export function GalleryAdminPanel({
  isOpen,
  onClose,
  user,
  galleryPhotos,
  galleryMode,
  onRefreshGallery,
}: GalleryAdminPanelProps) {
  const [pinUnlocked, setPinUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

  const [tab, setTab] = useState<AdminTab>('photos');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  // Add / edit photo form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryCategory>('Residential');
  const [location, setLocation] = useState('Greater Noida West');
  const [dateLabel, setDateLabel] = useState(
    new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
  );
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [uploadingFile, setUploadingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Admin inbox state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [applications, setApplications] = useState<JobApplicationRecord[]>([]);
  const [loadingInbox, setLoadingInbox] = useState(false);

  const isAdminVerified = Boolean(
    user && isAuthorizedAdminEmail(user.email, user.emailVerified)
  );
  const runtimeInfo = getFirebaseRuntimeSummary();

  useEffect(() => {
    if (!isOpen || !isAdminVerified) return;
    if (tab === 'enquiries') {
      setLoadingInbox(true);
      fetchAdminEnquiries()
        .then(setEnquiries)
        .catch((err) => {
          console.error(err);
          setStatusMsg({ type: 'err', text: 'Failed to load enquiries from Firestore.' });
        })
        .finally(() => setLoadingInbox(false));
    } else if (tab === 'applications') {
      setLoadingInbox(true);
      fetchAdminApplications()
        .then(setApplications)
        .catch((err) => {
          console.error(err);
          setStatusMsg({ type: 'err', text: 'Failed to load job applications from Firestore.' });
        })
        .finally(() => setLoadingInbox(false));
    }
  }, [isOpen, isAdminVerified, tab]);

  if (!isOpen) return null;

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Residential');
    setLocation('Greater Noida West');
    setDateLabel(new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }));
    setImageUrl('');
    setDescription('');
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === CONFIGURED_PIN) {
      setPinUnlocked(true);
      setPinError(null);
    } else {
      setPinError('Incorrect team PIN. Please check with the office administrator.');
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setStatusMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
      setStatusMsg({
        type: 'err',
        text: 'Google sign-in was cancelled or blocked. Please allow popups and try again.',
      });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setEnquiries([]);
    setApplications([]);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMsg(null);
    setUploadingFile(true);
    try {
      const uploadedUrl = await uploadGalleryImageFile(file);
      setImageUrl(uploadedUrl);
      setStatusMsg({ type: 'ok', text: 'Photo uploaded successfully. Complete details and save.' });
    } catch (err) {
      console.error(err);
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Photo upload failed.',
      });
    } finally {
      setUploadingFile(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSavePhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setBusy(true);
    try {
      if (editingId) {
        await updateGalleryPhoto(editingId, {
          title,
          category,
          location,
          date: dateLabel,
          imageUrl,
          description,
        });
        setStatusMsg({ type: 'ok', text: 'Photo updated in database.' });
      } else {
        const maxOrder = galleryPhotos.reduce((max, item) => Math.max(max, item.sortOrder), 0);
        await addGalleryPhoto({
          title,
          category,
          location,
          date: dateLabel,
          imageUrl,
          description,
          sortOrder: maxOrder + 1,
        });
        setStatusMsg({ type: 'ok', text: 'New site photo saved to gallery.' });
      }
      resetForm();
      await onRefreshGallery();
    } catch (err) {
      console.error(err);
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Could not save photo to Firestore.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleStartEdit = (photo: GalleryPhotoRecord) => {
    if (photo.source === 'starter') {
      setStatusMsg({
        type: 'err',
        text: 'Import starter photos into Firestore first to edit, reorder, or delete them.',
      });
      return;
    }
    setEditingId(photo.id);
    setTitle(photo.title);
    setCategory(photo.category);
    setLocation(photo.location);
    setDateLabel(photo.date);
    setImageUrl(photo.imageUrl);
    setDescription(photo.description ?? '');
    setStatusMsg(null);
  };

  const handleDeletePhoto = async (photo: GalleryPhotoRecord) => {
    if (photo.source === 'starter') {
      setStatusMsg({
        type: 'err',
        text: 'Import starter photos into Firestore first before deleting.',
      });
      return;
    }
    setBusy(true);
    setStatusMsg(null);
    try {
      await deleteGalleryPhoto(photo.id);
      if (editingId === photo.id) resetForm();
      setStatusMsg({ type: 'ok', text: `Removed "${photo.title}" from gallery.` });
      await onRefreshGallery();
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'err', text: 'Failed to delete photo.' });
    } finally {
      setBusy(false);
    }
  };

  const handleMovePhoto = async (index: number, direction: -1 | 1) => {
    if (galleryMode !== 'firestore') {
      setStatusMsg({
        type: 'err',
        text: 'Import starter photos into Firestore first to reorder gallery items.',
      });
      return;
    }
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= galleryPhotos.length) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      await swapGalleryPhotoOrder(galleryPhotos[index], galleryPhotos[targetIndex]);
      await onRefreshGallery();
      setStatusMsg({ type: 'ok', text: 'Gallery order updated.' });
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'err', text: 'Could not reorder photos.' });
    } finally {
      setBusy(false);
    }
  };

  const handleSeedStarter = async () => {
    setBusy(true);
    setStatusMsg(null);
    try {
      const count = await seedStarterGalleryToFirestore();
      await onRefreshGallery();
      setStatusMsg({
        type: 'ok',
        text: `Imported ${count} starter project photos into Firestore.`,
      });
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'err', text: 'Could not import starter gallery.' });
    } finally {
      setBusy(false);
    }
  };

  const handleEnquiryStatus = async (id: string, status: EnquiryRecord['status']) => {
    try {
      await updateEnquiryStatus(id, status);
      setEnquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'err', text: 'Could not update enquiry status.' });
    }
  };

  const handleApplicationStatus = async (id: string, status: JobApplicationRecord['status']) => {
    try {
      await updateApplicationStatus(id, status);
      setApplications((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch (err) {
      console.error(err);
      setStatusMsg({ type: 'err', text: 'Could not update application status.' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1F3A]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl bg-[#FAF9F6] h-full overflow-y-auto border-l border-[#E4DFD5] flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0B1F3A] text-white px-6 py-4 flex items-center justify-between gap-4 border-b border-[#1D3557]">
          <div className="min-w-0">
            <p className="text-xs text-[#FF9A56] font-medium">
              Backend Management · JAGDAMBA BUILD SOLUTIONS Pvt. Ltd.
            </p>
            <h2 id="admin-panel-title" className="font-display text-xl sm:text-2xl font-semibold truncate">
              Gallery &amp; Enquiry Admin
            </h2>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin panel"
              className="w-10 h-10 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Step 1: Team PIN convenience gate */}
        {!pinUnlocked && !isAdminVerified ? (
          <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
            <form
              onSubmit={handlePinSubmit}
              className="w-full max-w-md bg-white border border-[#E4DFD5] p-8 space-y-5"
            >
              <Lock className="w-7 h-7 text-[#F36F21]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-1">
                  Authorized Team Access
                </h3>
                <p className="text-sm text-[#4F4D47] leading-relaxed">
                  Enter the team PIN to proceed to Google administrator sign-in. Database permissions are strictly enforced by Firebase Auth &amp; Firestore security rules.
                </p>
              </div>
              <div>
                <label htmlFor="admin-pin-input" className="block text-sm font-medium text-[#1A1D21] mb-1.5">
                  Team PIN
                </label>
                <input
                  id="admin-pin-input"
                  type="password"
                  autoComplete="off"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Default demo PIN: 2026"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] tabular-nums focus:outline-none focus:border-[#F36F21]"
                />
                <p className="text-xs text-[#6E6A61] mt-1.5">
                  Set <code className="font-mono text-[#0B1F3A]">VITE_ADMIN_PIN</code> in your environment to customize this screen lock.
                </p>
              </div>
              {pinError && (
                <p role="alert" className="text-xs text-[#9B2C2C] bg-[#FFF5F5] border border-[#FEB2B2] px-3 py-2">
                  {pinError}
                </p>
              )}
              <button
                type="submit"
                className="w-full bg-[#0B1F3A] text-white py-3 text-sm font-semibold hover:bg-[#132D52] cursor-pointer"
              >
                Continue to Admin Sign-In
              </button>
            </form>
          </div>
        ) : !isAdminVerified ? (
          /* Step 2: Real Firebase Google Auth gate */
          <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
            <div className="w-full max-w-md bg-white border border-[#E4DFD5] p-8 space-y-5">
              <ShieldCheck className="w-7 h-7 text-[#F36F21]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-2">
                  Verify Administrator Identity
                </h3>
                <p className="text-sm text-[#4F4D47] leading-relaxed">
                  Sign in with the authorized Google account (<span className="font-medium text-[#0B1F3A]">{PRIMARY_ADMIN_EMAIL}</span>) to upload site photos, reorder the gallery, or view submitted enquiries and applications.
                </p>
              </div>

              {user && !isAdminVerified && (
                <div className="text-xs text-[#9B2C2C] bg-[#FFF5F5] border border-[#FEB2B2] p-3 leading-relaxed">
                  Signed in as <strong>{user.email}</strong>, which does not have administrator write permissions. Please sign out and switch to the authorized admin account.
                </div>
              )}

              {statusMsg && (
                <div
                  className={`text-xs px-3 py-2 border ${
                    statusMsg.type === 'err'
                      ? 'bg-[#FFF5F5] border-[#FEB2B2] text-[#9B2C2C]'
                      : 'bg-[#F3FAF6] border-[#CBE5D6] text-[#1B6E43]'
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handleGoogleSignIn}
                  className="w-full bg-[#0B1F3A] text-white py-3 text-sm font-semibold hover:bg-[#132D52] disabled:opacity-60 cursor-pointer"
                >
                  {authBusy ? 'Opening Google Sign-In…' : 'Sign In with Google'}
                </button>
                <button
                  type="button"
                  onClick={() => setTab('setup')}
                  className="w-full border border-[#E4DFD5] text-[#4F4D47] py-2.5 text-xs font-medium hover:text-[#0B1F3A] hover:bg-[#F3F0EA] cursor-pointer"
                >
                  View Firebase Backend Setup Instructions
                </button>
              </div>
              {tab === 'setup' && (
                <div className="pt-4 border-t border-[#E4DFD5] text-xs text-[#4F4D47] space-y-2 leading-relaxed">
                  <p><strong>Project ID:</strong> <code className="font-mono">{runtimeInfo.projectId}</code></p>
                  <p><strong>Database ID:</strong> <code className="font-mono">{runtimeInfo.databaseId}</code></p>
                  <p>Uploaded image files are persisted via the authenticated Express endpoint <code className="font-mono">/api/upload</code>, and metadata/enquiries are stored in Firestore.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Authenticated Admin Workspace */
          <div className="flex-1 flex flex-col">
            {/* Sub-navigation Tabs */}
            <div className="bg-white border-b border-[#E4DFD5] px-6 py-3 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1 p-1 bg-[#F3F0EA] border border-[#E4DFD5]">
                {([
                  { id: 'photos', label: 'Gallery Photos', icon: ImagePlus },
                  { id: 'enquiries', label: 'Enquiries', icon: Mail },
                  { id: 'applications', label: 'Applications', icon: FileText },
                  { id: 'setup', label: 'Setup & Env', icon: Database },
                ] as const).map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setTab(id);
                      setStatusMsg(null);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      tab === id ? 'bg-[#0B1F3A] text-white' : 'text-[#4F4D47] hover:text-[#0B1F3A]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#6E6A61] truncate">
                Signed in: {user?.email}
              </p>
            </div>

            <div className="p-6 space-y-6 flex-1">
              {statusMsg && (
                <div
                  role="status"
                  className={`text-sm px-4 py-3 border ${
                    statusMsg.type === 'err'
                      ? 'bg-[#FFF5F5] border-[#FEB2B2] text-[#9B2C2C]'
                      : 'bg-[#F3FAF6] border-[#CBE5D6] text-[#1B6E43]'
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              {tab === 'photos' && (
                <div className="space-y-8">
                  {galleryMode === 'starter' && (
                    <div className="bg-[#FFF4EC] border border-[#FCD5BA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-sm text-[#4F4D47]">
                        Currently showing the built-in starter gallery. Import these 6 photos into your Firestore database so you can edit, reorder, or delete them.
                      </p>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={handleSeedStarter}
                        className="bg-[#0B1F3A] text-white px-4 py-2 text-xs font-semibold hover:bg-[#132D52] disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Import Starter Gallery
                      </button>
                    </div>
                  )}

                  {/* Add / Edit Form */}
                  <form
                    onSubmit={handleSavePhoto}
                    className="bg-white border border-[#E4DFD5] p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                        {editingId ? 'Edit Site Photo' : 'Add New Site Photo'}
                      </h3>
                      {editingId && (
                        <button
                          type="button"
                          onClick={resetForm}
                          className="text-xs font-medium text-[#6E6A61] hover:text-[#0B1F3A] cursor-pointer"
                        >
                          Cancel edit
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="photo-title" className="block text-xs font-semibold text-[#1A1D21] mb-1">
                          Project Title *
                        </label>
                        <input
                          id="photo-title"
                          type="text"
                          required
                          maxLength={FIELD_LIMITS.titleMax}
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g. Sector 4 Duplex Elevation"
                          className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                        />
                      </div>
                      <div>
                        <label htmlFor="photo-category" className="block text-xs font-semibold text-[#1A1D21] mb-1">
                          Category *
                        </label>
                        <select
                          id="photo-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value as GalleryCategory)}
                          className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                        >
                          {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="photo-location" className="block text-xs font-semibold text-[#1A1D21] mb-1">
                          Location *
                        </label>
                        <input
                          id="photo-location"
                          type="text"
                          required
                          maxLength={FIELD_LIMITS.locationMax}
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Gaur City, Sector 4"
                          className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                        />
                      </div>
                      <div>
                        <label htmlFor="photo-date" className="block text-xs font-semibold text-[#1A1D21] mb-1">
                          Date / Month *
                        </label>
                        <input
                          id="photo-date"
                          type="text"
                          required
                          maxLength={FIELD_LIMITS.dateMax}
                          value={dateLabel}
                          onChange={(e) => setDateLabel(e.target.value)}
                          placeholder="e.g. December 2026"
                          className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                        />
                      </div>
                    </div>

                    {/* Image Upload + URL */}
                    <div className="space-y-2.5">
                      <label htmlFor="photo-url" className="block text-xs font-semibold text-[#1A1D21]">
                        Site Photograph (Upload file or paste HTTPS URL) *
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          id="photo-url"
                          type="text"
                          required
                          maxLength={FIELD_LIMITS.imageUrlMax}
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          placeholder="https://... or upload a file →"
                          className="flex-1 px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                        />
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <button
                          type="button"
                          disabled={uploadingFile}
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center justify-center gap-2 border border-[#0B1F3A] bg-white text-[#0B1F3A] px-4 py-2 text-xs font-semibold hover:bg-[#F3F0EA] disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                          {uploadingFile ? 'Uploading…' : 'Upload File'}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="text-[11px] text-[#6E6A61]">Quick sample:</span>
                        {SAMPLE_PRESETS.map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => setImageUrl(preset.url)}
                            className="text-[11px] text-[#C24E0E] hover:text-[#0B1F3A] underline underline-offset-2 cursor-pointer"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="photo-desc" className="block text-xs font-semibold text-[#1A1D21] mb-1">
                        Brief Note (optional)
                      </label>
                      <textarea
                        id="photo-desc"
                        rows={2}
                        maxLength={FIELD_LIMITS.descriptionMax}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Scope highlights, finish material, or stage status..."
                        className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A] focus:outline-none focus:border-[#F36F21]"
                      />
                    </div>

                    {imageUrl && (
                      <div className="w-40 aspect-[4/3] border border-[#E4DFD5] overflow-hidden bg-[#F3F0EA]">
                        <SafeImage src={imageUrl} alt="Upload preview" className="w-full h-full object-cover" />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={busy || uploadingFile}
                      className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#132D52] disabled:opacity-60 cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4 text-[#FF9A56]" aria-hidden="true" />
                      {busy ? 'Saving…' : editingId ? 'Save Changes' : 'Add Photo to Gallery'}
                    </button>
                  </form>

                  {/* Existing Photos List (Reorder / Edit / Delete) */}
                  <div className="space-y-3">
                    <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                      Published Gallery Items ({galleryPhotos.length})
                    </h3>
                    <div className="divide-y divide-[#E4DFD5] border border-[#E4DFD5] bg-white">
                      {galleryPhotos.map((photo, idx) => (
                        <div
                          key={photo.id}
                          className="p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                        >
                          <div className="w-24 aspect-[4/3] border border-[#E4DFD5] overflow-hidden shrink-0 bg-[#F3F0EA]">
                            <SafeImage src={photo.imageUrl} alt={photo.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-[#6E6A61] truncate">
                              {photo.category} · {photo.date} · {photo.source === 'starter' ? 'Starter Preview' : 'Saved in Firestore'}
                            </p>
                            <p className="text-sm font-semibold text-[#0B1F3A] truncate">
                              {photo.title}
                            </p>
                            <p className="text-xs text-[#4F4D47] truncate">{photo.location}</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={busy || idx === 0}
                              onClick={() => handleMovePhoto(idx, -1)}
                              aria-label={`Move ${photo.title} up`}
                              className="w-9 h-9 inline-flex items-center justify-center border border-[#E4DFD5] text-[#0B1F3A] hover:bg-[#F3F0EA] disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowUp className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              disabled={busy || idx === galleryPhotos.length - 1}
                              onClick={() => handleMovePhoto(idx, 1)}
                              aria-label={`Move ${photo.title} down`}
                              className="w-9 h-9 inline-flex items-center justify-center border border-[#E4DFD5] text-[#0B1F3A] hover:bg-[#F3F0EA] disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowDown className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleStartEdit(photo)}
                              aria-label={`Edit ${photo.title}`}
                              className="w-9 h-9 inline-flex items-center justify-center border border-[#E4DFD5] text-[#0B1F3A] hover:bg-[#F3F0EA] cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleDeletePhoto(photo)}
                              aria-label={`Delete ${photo.title}`}
                              className="w-9 h-9 inline-flex items-center justify-center border border-[#FEB2B2] text-[#9B2C2C] hover:bg-[#FFF5F5] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'enquiries' && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                    Client Enquiries
                  </h3>
                  {loadingInbox ? (
                    <p className="text-sm text-[#6E6A61]">Loading enquiries…</p>
                  ) : enquiries.length === 0 ? (
                    <div className="bg-white border border-[#E4DFD5] p-8 text-center text-sm text-[#6E6A61]">
                      No enquiries submitted yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {enquiries.map((item) => (
                        <div key={item.id} className="bg-white border border-[#E4DFD5] p-5 space-y-2.5">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-[#0B1F3A]">
                                {item.fullName}
                              </p>
                              <p className="text-xs text-[#6E6A61] tabular-nums">
                                {item.phone} · {item.email} · {item.serviceType}
                                {item.createdAt ? ` · ${formatFirestoreDate(item.createdAt)}` : ''}
                              </p>
                            </div>
                            <select
                              aria-label={`Status for ${item.fullName}`}
                              value={item.status}
                              onChange={(e) =>
                                handleEnquiryStatus(item.id, e.target.value as EnquiryRecord['status'])
                              }
                              className="px-2.5 py-1.5 text-xs font-medium bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A]"
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </div>
                          {item.budgetLocation && (
                            <p className="text-xs font-medium text-[#C24E0E]">
                              Budget / Location: {item.budgetLocation}
                            </p>
                          )}
                          <p className="text-sm text-[#4F4D47] leading-relaxed">{item.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === 'applications' && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                    Career Applications
                  </h3>
                  {loadingInbox ? (
                    <p className="text-sm text-[#6E6A61]">Loading applications…</p>
                  ) : applications.length === 0 ? (
                    <div className="bg-white border border-[#E4DFD5] p-8 text-center text-sm text-[#6E6A61]">
                      No job applications submitted yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {applications.map((item) => (
                        <div key={item.id} className="bg-white border border-[#E4DFD5] p-5 space-y-2.5">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-[#0B1F3A]">
                                {item.fullName} — {item.role}
                              </p>
                              <p className="text-xs text-[#6E6A61] tabular-nums">
                                {item.phone} · {item.email} · {item.experience}
                                {item.createdAt ? ` · ${formatFirestoreDate(item.createdAt)}` : ''}
                              </p>
                            </div>
                            <select
                              aria-label={`Status for ${item.fullName}`}
                              value={item.status}
                              onChange={(e) =>
                                handleApplicationStatus(
                                  item.id,
                                  e.target.value as JobApplicationRecord['status']
                                )
                              }
                              className="px-2.5 py-1.5 text-xs font-medium bg-[#FAF9F6] border border-[#D8D2C6] text-[#0B1F3A]"
                            >
                              <option value="Submitted">Submitted</option>
                              <option value="Shortlisted">Shortlisted</option>
                              <option value="Reviewed">Reviewed</option>
                            </select>
                          </div>
                          {item.resumeLink && (
                            <a
                              href={item.resumeLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-block text-xs font-semibold text-[#C24E0E] underline underline-offset-2"
                            >
                              Open Resume / Portfolio Link
                            </a>
                          )}
                          {item.notes && (
                            <p className="text-sm text-[#4F4D47] leading-relaxed">{item.notes}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === 'setup' && (
                <div className="space-y-5 bg-white border border-[#E4DFD5] p-6 text-sm text-[#4F4D47] leading-relaxed">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0B1F3A] mb-2">
                      Connected Backend Configuration
                    </h3>
                    <p>
                      All gallery records, Contact Us enquiries, and Career applications are persisted in Firebase Firestore with hardened security rules enforced server-side.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#FAF9F6] border border-[#E4DFD5] p-4 font-mono text-[#0B1F3A]">
                    <div>
                      <span className="text-[#6E6A61] block mb-0.5 font-sans font-semibold">Project ID</span>
                      {runtimeInfo.projectId}
                    </div>
                    <div>
                      <span className="text-[#6E6A61] block mb-0.5 font-sans font-semibold">Firestore Database ID</span>
                      {runtimeInfo.databaseId}
                    </div>
                    <div>
                      <span className="text-[#6E6A61] block mb-0.5 font-sans font-semibold">Storage Bucket</span>
                      {runtimeInfo.storageBucket}
                    </div>
                    <div>
                      <span className="text-[#6E6A61] block mb-0.5 font-sans font-semibold">Authorized Admin</span>
                      {PRIMARY_ADMIN_EMAIL}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-[#0B1F3A]">Image Storage &amp; Migration Notes</h4>
                    <p>
                      Photo uploads from the admin panel are validated (JPEG/PNG/WebP, max 5 MB) and saved through the authenticated backend endpoint <code className="font-mono text-[#0B1F3A]">/api/upload</code>, which verifies your Google ID token before storing the file.
                    </p>
                    <p>
                      For multi-instance production hosting, configure persistent cloud object storage (such as enabling Firebase Storage rules in the Firebase Console) or attach a mounted volume for <code className="font-mono text-[#0B1F3A]">data/uploads</code>. Set <code className="font-mono text-[#0B1F3A]">VITE_ADMIN_PIN</code> and <code className="font-mono text-[#0B1F3A]">ADMIN_EMAILS</code> in your deployment environment variables.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
