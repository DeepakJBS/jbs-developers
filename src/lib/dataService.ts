import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  HTTPS_URL_REGEX,
  IMAGE_URL_REGEX,
  PHONE_REGEX,
} from './types';
import type {
  EnquiryRecord,
  EnquiryServiceType,
  GalleryCategory,
  GalleryPhotoRecord,
  JobApplicationRecord,
} from './types';
import { STARTER_GALLERY_PHOTOS } from '../data/brandData';

const GALLERY_PATH = 'galleryPhotos';
const ENQUIRIES_PATH = 'enquiries';
const APPLICATIONS_PATH = 'jobApplications';
const LOCAL_GALLERY_KEY = 'jbs_gallery_local_cache_v1';

export function loadLocalGalleryFallback(): GalleryPhotoRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_GALLERY_KEY);
    if (!raw) return STARTER_GALLERY_PHOTOS;
    const parsed = JSON.parse(raw) as GalleryPhotoRecord[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : STARTER_GALLERY_PHOTOS;
  } catch {
    return STARTER_GALLERY_PHOTOS;
  }
}

export function saveLocalGalleryFallback(items: GalleryPhotoRecord[]): void {
  try {
    localStorage.setItem(LOCAL_GALLERY_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchGalleryPhotos(): Promise<{
  photos: GalleryPhotoRecord[];
  mode: 'firestore' | 'starter';
}> {
  try {
    const q = query(
      collection(db, GALLERY_PATH),
      orderBy('sortOrder', 'asc'),
      limit(100)
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return { photos: STARTER_GALLERY_PHOTOS, mode: 'starter' };
    }
    const items: GalleryPhotoRecord[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: String(data.title ?? ''),
        category: (data.category as GalleryCategory) ?? 'Residential',
        location: String(data.location ?? ''),
        date: String(data.date ?? ''),
        imageUrl: String(data.imageUrl ?? ''),
        description: data.description ? String(data.description) : undefined,
        sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 0,
        createdBy: String(data.createdBy ?? ''),
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        source: 'firestore',
      };
    });
    return { photos: items, mode: 'firestore' };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, GALLERY_PATH);
  }
}

export interface NewGalleryPhotoInput {
  title: string;
  category: GalleryCategory;
  location: string;
  date: string;
  imageUrl: string;
  description?: string;
  sortOrder: number;
}

export function validateGalleryPhotoInput(input: NewGalleryPhotoInput): string | null {
  const title = input.title.trim();
  const location = input.location.trim();
  const date = input.date.trim();
  const imageUrl = input.imageUrl.trim();
  const description = (input.description ?? '').trim();

  if (title.length < FIELD_LIMITS.titleMin || title.length > FIELD_LIMITS.titleMax) {
    return `Title must be between ${FIELD_LIMITS.titleMin} and ${FIELD_LIMITS.titleMax} characters.`;
  }
  if (location.length < FIELD_LIMITS.locationMin || location.length > FIELD_LIMITS.locationMax) {
    return `Location must be between ${FIELD_LIMITS.locationMin} and ${FIELD_LIMITS.locationMax} characters.`;
  }
  if (date.length < FIELD_LIMITS.dateMin || date.length > FIELD_LIMITS.dateMax) {
    return `Date label must be between ${FIELD_LIMITS.dateMin} and ${FIELD_LIMITS.dateMax} characters.`;
  }
  if (!IMAGE_URL_REGEX.test(imageUrl) || imageUrl.length > FIELD_LIMITS.imageUrlMax) {
    return 'Image URL must start with https://, /api/uploads/, or /src/assets/.';
  }
  if (description.length > FIELD_LIMITS.descriptionMax) {
    return `Description cannot exceed ${FIELD_LIMITS.descriptionMax} characters.`;
  }
  return null;
}

export async function addGalleryPhoto(input: NewGalleryPhotoInput): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in with an authorized admin account first.');
  }
  const validationError = validateGalleryPhotoInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const docData: Record<string, unknown> = {
    title: input.title.trim(),
    category: input.category,
    location: input.location.trim(),
    date: input.date.trim(),
    imageUrl: input.imageUrl.trim(),
    sortOrder: Math.max(0, Math.min(100000, Math.round(input.sortOrder))),
    createdBy: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const description = (input.description ?? '').trim();
  if (description) {
    docData.description = description;
  }

  try {
    const docRef = await addDoc(collection(db, GALLERY_PATH), docData);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, GALLERY_PATH);
  }
}

export async function updateGalleryPhoto(
  id: string,
  updates: Partial<Pick<NewGalleryPhotoInput, 'title' | 'category' | 'location' | 'date' | 'description' | 'sortOrder' | 'imageUrl'>>
): Promise<void> {
  const path = `${GALLERY_PATH}/${id}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (updates.title !== undefined) payload.title = updates.title.trim().slice(0, FIELD_LIMITS.titleMax);
  if (updates.category !== undefined) payload.category = updates.category;
  if (updates.location !== undefined) payload.location = updates.location.trim().slice(0, FIELD_LIMITS.locationMax);
  if (updates.date !== undefined) payload.date = updates.date.trim().slice(0, FIELD_LIMITS.dateMax);
  if (updates.imageUrl !== undefined) payload.imageUrl = updates.imageUrl.trim().slice(0, FIELD_LIMITS.imageUrlMax);
  if (updates.description !== undefined) payload.description = updates.description.trim().slice(0, FIELD_LIMITS.descriptionMax);
  if (updates.sortOrder !== undefined) {
    payload.sortOrder = Math.max(0, Math.min(100000, Math.round(updates.sortOrder)));
  }

  try {
    await updateDoc(doc(db, GALLERY_PATH, id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteGalleryPhoto(id: string): Promise<void> {
  const path = `${GALLERY_PATH}/${id}`;
  try {
    await deleteDoc(doc(db, GALLERY_PATH, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function swapGalleryPhotoOrder(
  photoA: GalleryPhotoRecord,
  photoB: GalleryPhotoRecord
): Promise<void> {
  try {
    const batch = writeBatch(db);
    const orderA = photoA.sortOrder;
    const orderB = photoB.sortOrder;
    const nextA = orderA === orderB ? orderB + 1 : orderB;
    const nextB = orderA === orderB ? orderA : orderA;

    batch.update(doc(db, GALLERY_PATH, photoA.id), {
      sortOrder: nextA,
      updatedAt: serverTimestamp(),
    });
    batch.update(doc(db, GALLERY_PATH, photoB.id), {
      sortOrder: nextB,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, GALLERY_PATH);
  }
}

export async function seedStarterGalleryToFirestore(): Promise<number> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in as admin to import starter gallery photos.');
  }
  try {
    const batch = writeBatch(db);
    for (const item of STARTER_GALLERY_PHOTOS) {
      const ref = doc(db, GALLERY_PATH, item.id);
      batch.set(ref, {
        title: item.title,
        category: item.category,
        location: item.location,
        date: item.date,
        imageUrl: item.imageUrl,
        description: item.description ?? '',
        sortOrder: item.sortOrder,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
    return STARTER_GALLERY_PHOTOS.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, GALLERY_PATH);
  }
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : '';
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => {
        const maxWidth = 1600;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputMime, 0.84));
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadGalleryImageFile(file: File): Promise<string> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Please choose a JPEG, PNG, or WebP photograph.');
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error('Selected image must be smaller than 8 MB.');
  }
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Sign in with your authorized admin account before uploading.');
  }

  const dataUrl = await compressImageToDataUrl(file);
  const idToken = await user.getIdToken();

  const resp = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ dataUrl }),
  });

  if (!resp.ok) {
    const body = (await resp.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || 'Image upload failed.');
  }

  const data = (await resp.json()) as { url: string };
  return data.url;
}

export interface EnquiryInput {
  fullName: string;
  phone: string;
  email: string;
  serviceType: EnquiryServiceType;
  budgetLocation?: string;
  message: string;
}

export async function submitEnquiry(input: EnquiryInput): Promise<string> {
  const fullName = input.fullName.trim();
  const phone = input.phone.trim();
  const email = input.email.trim();
  const budgetLocation = (input.budgetLocation ?? '').trim();
  const message = input.message.trim();

  if (fullName.length < FIELD_LIMITS.fullNameMin || fullName.length > FIELD_LIMITS.fullNameMax) {
    throw new Error('Please enter your full name.');
  }
  if (!PHONE_REGEX.test(phone)) {
    throw new Error('Please enter a valid contact phone number.');
  }
  if (!EMAIL_REGEX.test(email) || email.length > FIELD_LIMITS.emailMax) {
    throw new Error('Please enter a valid email address.');
  }
  if (budgetLocation.length > FIELD_LIMITS.budgetLocationMax) {
    throw new Error('Budget/location notes must be under 240 characters.');
  }
  if (message.length < FIELD_LIMITS.messageMin || message.length > FIELD_LIMITS.messageMax) {
    throw new Error('Please include a short message about your requirement.');
  }

  const id = `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const payload: Record<string, unknown> = {
    fullName,
    phone,
    email,
    serviceType: input.serviceType,
    message,
    status: 'New',
    createdAt: serverTimestamp(),
  };
  if (budgetLocation) {
    payload.budgetLocation = budgetLocation;
  }

  try {
    await setDoc(doc(db, ENQUIRIES_PATH, id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${ENQUIRIES_PATH}/${id}`);
  }
}

export interface JobApplicationInput {
  fullName: string;
  phone: string;
  email: string;
  role: string;
  experience: string;
  resumeLink?: string;
  notes?: string;
}

export async function submitJobApplication(input: JobApplicationInput): Promise<string> {
  const fullName = input.fullName.trim();
  const phone = input.phone.trim();
  const email = input.email.trim();
  const role = input.role.trim();
  const experience = input.experience.trim();
  const resumeLink = (input.resumeLink ?? '').trim();
  const notes = (input.notes ?? '').trim();

  if (fullName.length < FIELD_LIMITS.fullNameMin || fullName.length > FIELD_LIMITS.fullNameMax) {
    throw new Error('Please enter your full name.');
  }
  if (!PHONE_REGEX.test(phone)) {
    throw new Error('Please enter a valid phone number.');
  }
  if (!EMAIL_REGEX.test(email) || email.length > FIELD_LIMITS.emailMax) {
    throw new Error('Please enter a valid email address.');
  }
  if (role.length < 2 || role.length > FIELD_LIMITS.roleMax) {
    throw new Error('Please select a valid role.');
  }
  if (experience.length < 1 || experience.length > FIELD_LIMITS.experienceMax) {
    throw new Error('Please enter your experience (e.g. 3 years).');
  }
  if (resumeLink && (!HTTPS_URL_REGEX.test(resumeLink) || resumeLink.length > FIELD_LIMITS.resumeLinkMax)) {
    throw new Error('Resume link must start with https:// (for example Google Drive or LinkedIn).');
  }
  if (notes.length > FIELD_LIMITS.notesMax) {
    throw new Error('Notes must be under 1500 characters.');
  }

  const id = `app_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const payload: Record<string, unknown> = {
    fullName,
    phone,
    email,
    role,
    experience,
    status: 'Submitted',
    createdAt: serverTimestamp(),
  };
  if (resumeLink) payload.resumeLink = resumeLink;
  if (notes) payload.notes = notes;

  try {
    await setDoc(doc(db, APPLICATIONS_PATH, id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${APPLICATIONS_PATH}/${id}`);
  }
}

export async function fetchAdminEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const q = query(collection(db, ENQUIRIES_PATH), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        fullName: String(data.fullName ?? ''),
        phone: String(data.phone ?? ''),
        email: String(data.email ?? ''),
        serviceType: (data.serviceType as EnquiryServiceType) ?? 'Construction',
        budgetLocation: data.budgetLocation ? String(data.budgetLocation) : undefined,
        message: String(data.message ?? ''),
        status: (data.status as EnquiryRecord['status']) ?? 'New',
        createdAt: data.createdAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ENQUIRIES_PATH);
  }
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryRecord['status']
): Promise<void> {
  try {
    await updateDoc(doc(db, ENQUIRIES_PATH, id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${ENQUIRIES_PATH}/${id}`);
  }
}

export async function fetchAdminApplications(): Promise<JobApplicationRecord[]> {
  try {
    const q = query(collection(db, APPLICATIONS_PATH), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        fullName: String(data.fullName ?? ''),
        phone: String(data.phone ?? ''),
        email: String(data.email ?? ''),
        role: String(data.role ?? ''),
        experience: String(data.experience ?? ''),
        resumeLink: data.resumeLink ? String(data.resumeLink) : undefined,
        notes: data.notes ? String(data.notes) : undefined,
        status: (data.status as JobApplicationRecord['status']) ?? 'Submitted',
        createdAt: data.createdAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, APPLICATIONS_PATH);
  }
}

export async function updateApplicationStatus(
  id: string,
  status: JobApplicationRecord['status']
): Promise<void> {
  try {
    await updateDoc(doc(db, APPLICATIONS_PATH, id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${APPLICATIONS_PATH}/${id}`);
  }
}

export function formatFirestoreDate(val: unknown): string {
  if (!val) return '';
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    const d = (val as { toDate: () => Date }).toDate();
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  if (val instanceof Date) {
    return val.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  return String(val);
}
