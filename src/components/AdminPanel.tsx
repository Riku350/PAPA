import React, { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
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
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import {
  ArrowLeft,
  Bell,
  Check,
  Database,
  Edit3,
  Eye,
  FileText,
  Image as ImageIcon,
  Loader2,
  LogIn,
  LogOut,
  MapPin,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_GALLERY,
  DEFAULT_NOTICES,
  DEFAULT_SERVICE_GUIDES,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaultData';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  storage,
} from '../lib/firebase';
import { compressGalleryImage } from '../lib/imageCompressor';
import type {
  DistributionStatus,
  GalleryCategory,
  GalleryPhoto,
  Notice,
  NoticeCategory,
  ServiceGuide,
  SiteSettings,
} from '../types';
import { GallerySection } from './GallerySection';
import { HeroSection } from './HeroSection';
import { LocationAndContactSection } from './LocationAndContactSection';
import { NoticeBoardSection } from './NoticeBoardSection';
import { ServicesSection } from './ServicesSection';
import { WhatsAppSection } from './WhatsAppSection';

interface AdminPanelProps {
  user: User | null;
  isAdmin: boolean;
  authReady: boolean;
  currentSettings: SiteSettings;
  onExitAdmin: () => void;
  onDataUpdated: () => void;
}

type AdminTab = 'distribution' | 'notices' | 'gallery' | 'services' | 'contact';

const NOTICE_CATEGORIES: { value: NoticeCategory; label: string }[] = [
  { value: 'distribution_started', label: 'राशन वितरण शुरू' },
  { value: 'stock_arrived', label: 'नया स्टॉक प्राप्त' },
  { value: 'timing', label: 'वितरण तिथि व समय' },
  { value: 'shop_closed', label: 'दुकान बंद सूचना' },
  { value: 'server_issue', label: 'मशीन / सर्वर समस्या' },
  { value: 'govt_announcement', label: 'सरकारी घोषणा' },
];

const GALLERY_CATEGORIES: { value: GalleryCategory; label: string }[] = [
  { value: 'shop', label: 'राशन दुकान' },
  { value: 'distribution', label: 'राशन वितरण' },
  { value: 'grains', label: 'गेहूँ व चावल' },
  { value: 'public_service', label: 'जन सेवा' },
  { value: 'events', label: 'कार्यक्रम व घोषणा' },
];

export const AdminPanel: React.FC<AdminPanelProps> = ({
  user,
  isAdmin,
  authReady,
  currentSettings,
  onExitAdmin,
  onDataUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('distribution');
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(currentSettings);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [serviceGuides, setServiceGuides] = useState<ServiceGuide[]>([]);

  const [busyMessage, setBusyMessage] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [showPreview, setShowPreview] = useState(false);

  // Notice form state
  const [editingNoticeId, setEditingNoticeId] = useState<string | null>(null);
  const [noticeForm, setNoticeForm] = useState<{
    titleHi: string;
    titleEn: string;
    bodyHi: string;
    bodyEn: string;
    category: NoticeCategory;
    isPinned: boolean;
    isPublished: boolean;
  }>({
    titleHi: '',
    titleEn: '',
    bodyHi: '',
    bodyEn: '',
    category: 'distribution_started',
    isPinned: false,
    isPublished: true,
  });

  // Gallery upload/edit state
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewInfo, setPhotoPreviewInfo] = useState<string>('');
  const [photoForm, setPhotoForm] = useState<{
    titleHi: string;
    titleEn: string;
    category: GalleryCategory;
    captionHi: string;
    imageUrl: string;
    storagePath: string;
    isPublished: boolean;
  }>({
    titleHi: '',
    titleEn: '',
    category: 'shop',
    captionHi: '',
    imageUrl: '',
    storagePath: '',
    isPublished: true,
  });

  // Service guide form state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<{
    slug: string;
    titleHi: string;
    titleEn: string;
    summaryHi: string;
    summaryEn: string;
    documentsText: string;
    stepsText: string;
    portalNoteHi: string;
    order: number;
    isActive: boolean;
  }>({
    slug: '',
    titleHi: '',
    titleEn: '',
    summaryHi: '',
    summaryEn: '',
    documentsText: '',
    stepsText: '',
    portalNoteHi: '',
    order: 6,
    isActive: true,
  });

  useEffect(() => {
    setDraftSettings(currentSettings);
  }, [currentSettings]);

  const loadAdminCollections = async () => {
    if (!authReady || !user || !isAdmin) return;
    try {
      const [noticesSnap, gallerySnap, servicesSnap] = await Promise.all([
        getDocs(query(collection(db, 'notices'), orderBy('createdAt', 'desc'), limit(50))),
        getDocs(query(collection(db, 'gallery'), orderBy('createdAt', 'desc'), limit(50))),
        getDocs(query(collection(db, 'serviceGuides'), orderBy('order', 'asc'), limit(30))),
      ]);

      setNotices(noticesSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Notice, 'id'>) })));
      setGallery(
        gallerySnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryPhoto, 'id'>) }))
      );
      setServiceGuides(
        servicesSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceGuide, 'id'>) }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'admin_collections');
    }
  };

  useEffect(() => {
    void loadAdminCollections();
  }, [authReady, user?.uid, isAdmin]);

  const handleLogin = async () => {
    setFeedback(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'लॉगिन करने में समस्या आई।',
      });
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleSeedCloudDefaults = async () => {
    if (!user) return;
    setBusyMessage('डिफ़ॉल्ट डेटा Firestore में सहेजा जा रहा है...');
    setFeedback(null);
    try {
      const batch = writeBatch(db);
      const settingsRef = doc(db, 'settings', 'siteConfig');
      batch.set(settingsRef, {
        ...DEFAULT_SITE_SETTINGS,
        shopName: draftSettings.shopName.slice(0, 100),
        ownerName: draftSettings.ownerName.slice(0, 100),
        phone: draftSettings.phone.slice(0, 20),
        whatsappNumber: draftSettings.whatsappNumber.slice(0, 15),
        whatsappGroupUrl: draftSettings.whatsappGroupUrl.slice(0, 300),
        address: draftSettings.address.slice(0, 250),
        addressHindi: draftSettings.addressHindi.slice(0, 250),
        latitude: Number(draftSettings.latitude) || 26.8085,
        longitude: Number(draftSettings.longitude) || 84.5162,
        distributionStatus: draftSettings.distributionStatus,
        distributionDates: draftSettings.distributionDates.slice(0, 120),
        distributionTiming: draftSettings.distributionTiming.slice(0, 120),
        heroAnnouncement: draftSettings.heroAnnouncement.slice(0, 300),
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      });

      DEFAULT_NOTICES.forEach((n) => {
        const refDoc = doc(db, 'notices', n.id);
        batch.set(refDoc, {
          titleHi: n.titleHi.slice(0, 160),
          titleEn: n.titleEn.slice(0, 160),
          bodyHi: n.bodyHi.slice(0, 1000),
          bodyEn: n.bodyEn.slice(0, 1000),
          category: n.category,
          isPinned: n.isPinned,
          isPublished: n.isPublished,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          authorUid: user.uid,
        });
      });

      DEFAULT_GALLERY.forEach((g) => {
        const refDoc = doc(db, 'gallery', g.id);
        batch.set(refDoc, {
          titleHi: g.titleHi.slice(0, 120),
          titleEn: g.titleEn.slice(0, 120),
          category: g.category,
          imageUrl: g.imageUrl.slice(0, 1000),
          storagePath: g.storagePath.slice(0, 300),
          captionHi: g.captionHi.slice(0, 300),
          isPublished: g.isPublished,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          authorUid: user.uid,
        });
      });

      DEFAULT_SERVICE_GUIDES.forEach((s) => {
        const refDoc = doc(db, 'serviceGuides', s.id);
        batch.set(refDoc, {
          slug: s.slug,
          titleHi: s.titleHi.slice(0, 120),
          titleEn: s.titleEn.slice(0, 120),
          summaryHi: s.summaryHi.slice(0, 400),
          summaryEn: s.summaryEn.slice(0, 400),
          documentsHi: s.documentsHi.slice(0, 20),
          stepsHi: s.stepsHi.slice(0, 15),
          portalNoteHi: s.portalNoteHi.slice(0, 300),
          order: s.order,
          isActive: s.isActive,
          updatedAt: serverTimestamp(),
          authorUid: user.uid,
        });
      });

      await batch.commit();
      await loadAdminCollections();
      onDataUpdated();
      setFeedback({ type: 'success', text: 'सभी डिफ़ॉल्ट रिकॉर्ड सफलतापूर्वक सहेजे गए।' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'seed_defaults');
    } finally {
      setBusyMessage(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setBusyMessage('सेटिंग्स सहेजी जा रही हैं...');
    setFeedback(null);
    try {
      const payload = {
        shopName: draftSettings.shopName.trim().slice(0, 100),
        ownerName: draftSettings.ownerName.trim().slice(0, 100),
        phone: draftSettings.phone.trim().slice(0, 20),
        whatsappNumber: draftSettings.whatsappNumber.replace(/\D/g, '').slice(0, 15) || '919955640355',
        whatsappGroupUrl: draftSettings.whatsappGroupUrl.trim().slice(0, 300),
        address: draftSettings.address.trim().slice(0, 250),
        addressHindi: draftSettings.addressHindi.trim().slice(0, 250),
        latitude: Number(draftSettings.latitude) || 26.8085,
        longitude: Number(draftSettings.longitude) || 84.5162,
        distributionStatus: draftSettings.distributionStatus,
        distributionDates: draftSettings.distributionDates.trim().slice(0, 120),
        distributionTiming: draftSettings.distributionTiming.trim().slice(0, 120),
        heroAnnouncement: draftSettings.heroAnnouncement.trim().slice(0, 300),
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      };
      await setDoc(doc(db, 'settings', 'siteConfig'), payload);
      onDataUpdated();
      setFeedback({ type: 'success', text: 'दुकान की जानकारी और वितरण समय सफलतापूर्वक प्रकाशित हो गया!' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'settings/siteConfig');
    } finally {
      setBusyMessage(null);
    }
  };

  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (noticeForm.titleHi.trim().length < 2 || noticeForm.bodyHi.trim().length < 2) {
      setFeedback({ type: 'error', text: 'कृपया सूचना का शीर्षक और विवरण भरें।' });
      return;
    }
    setBusyMessage('सूचना सहेजी जा रही है...');
    setFeedback(null);
    try {
      if (editingNoticeId) {
        await updateDoc(doc(db, 'notices', editingNoticeId), {
          titleHi: noticeForm.titleHi.trim().slice(0, 160),
          titleEn: noticeForm.titleEn.trim().slice(0, 160),
          bodyHi: noticeForm.bodyHi.trim().slice(0, 1000),
          bodyEn: noticeForm.bodyEn.trim().slice(0, 1000),
          category: noticeForm.category,
          isPinned: noticeForm.isPinned,
          isPublished: noticeForm.isPublished,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, 'notices'), {
          titleHi: noticeForm.titleHi.trim().slice(0, 160),
          titleEn: noticeForm.titleEn.trim().slice(0, 160),
          bodyHi: noticeForm.bodyHi.trim().slice(0, 1000),
          bodyEn: noticeForm.bodyEn.trim().slice(0, 1000),
          category: noticeForm.category,
          isPinned: noticeForm.isPinned,
          isPublished: noticeForm.isPublished,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          authorUid: user.uid,
        });
      }
      setEditingNoticeId(null);
      setNoticeForm({
        titleHi: '',
        titleEn: '',
        bodyHi: '',
        bodyEn: '',
        category: 'distribution_started',
        isPinned: false,
        isPublished: true,
      });
      await loadAdminCollections();
      onDataUpdated();
      setFeedback({ type: 'success', text: 'सूचना सफलतापूर्वक सहेजी गई।' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'notices');
    } finally {
      setBusyMessage(null);
    }
  };

  const handleDeleteNotice = async (id: string) => {
    setBusyMessage('सूचना हटाई जा रही है...');
    try {
      await deleteDoc(doc(db, 'notices', id));
      await loadAdminCollections();
      onDataUpdated();
      setFeedback({ type: 'success', text: 'सूचना हटाई गई।' });
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `notices/${id}`);
    } finally {
      setBusyMessage(null);
    }
  };

  const handleSaveGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (photoForm.titleHi.trim().length < 2) {
      setFeedback({ type: 'error', text: 'कृपया फोटो का शीर्षक लिखें।' });
      return;
    }
    if (!editingPhotoId && !photoFile && !photoForm.imageUrl.trim()) {
      setFeedback({ type: 'error', text: 'कृपया अपलोड करने के लिए फोटो चुनें।' });
      return;
    }

    setBusyMessage('फोटो संपीड़ित कर अपलोड किया जा रहा है...');
    setFeedback(null);
    try {
      let finalUrl = photoForm.imageUrl.trim();
      let finalStoragePath = photoForm.storagePath.trim();

      if (photoFile) {
        const compressed = await compressGalleryImage(photoFile);
        setPhotoPreviewInfo(
          `संपीड़ित आकार: ${compressed.compressedSizeKB} KB (मूल: ${compressed.originalSizeKB} KB)`
        );
        const path = `gallery/${Date.now()}_${compressed.fileName}`;
        const storageRef = ref(storage, path);
        await uploadBytes(storageRef, compressed.blob, { contentType: compressed.mimeType });
        finalUrl = await getDownloadURL(storageRef);
        finalStoragePath = path;
      }

      if (editingPhotoId) {
        await updateDoc(doc(db, 'gallery', editingPhotoId), {
          titleHi: photoForm.titleHi.trim().slice(0, 120),
          titleEn: photoForm.titleEn.trim().slice(0, 120),
          category: photoForm.category,
          captionHi: photoForm.captionHi.trim().slice(0, 300),
          imageUrl: finalUrl.slice(0, 1000),
          storagePath: finalStoragePath.slice(0, 300),
          isPublished: photoForm.isPublished,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, 'gallery'), {
          titleHi: photoForm.titleHi.trim().slice(0, 120),
          titleEn: photoForm.titleEn.trim().slice(0, 120),
          category: photoForm.category,
          captionHi: photoForm.captionHi.trim().slice(0, 300),
          imageUrl: finalUrl.slice(0, 1000),
          storagePath: finalStoragePath.slice(0, 300),
          isPublished: photoForm.isPublished,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          authorUid: user.uid,
        });
      }

      setEditingPhotoId(null);
      setPhotoFile(null);
      setPhotoPreviewInfo('');
      setPhotoForm({
        titleHi: '',
        titleEn: '',
        category: 'shop',
        captionHi: '',
        imageUrl: '',
        storagePath: '',
        isPublished: true,
      });
      await loadAdminCollections();
      onDataUpdated();
      setFeedback({ type: 'success', text: 'गैलरी फोटो सफलतापूर्वक सहेजा गया।' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? `अपलोड त्रुटि: ${err.message}`
            : 'फोटो अपलोड करने में समस्या आई। कृपया Firebase Storage नियम जांचें।',
      });
    } finally {
      setBusyMessage(null);
    }
  };

  const handleDeletePhoto = async (photo: GalleryPhoto) => {
    setBusyMessage('फोटो हटाया जा रहा है...');
    try {
      if (photo.storagePath) {
        try {
          await deleteObject(ref(storage, photo.storagePath));
        } catch (storageErr) {
          console.warn('Storage object cleanup skipped:', storageErr);
        }
      }
      await deleteDoc(doc(db, 'gallery', photo.id));
      await loadAdminCollections();
      onDataUpdated();
      setFeedback({ type: 'success', text: 'गैलरी फोटो हटाया गया।' });
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `gallery/${photo.id}`);
    } finally {
      setBusyMessage(null);
    }
  };

  const handleSaveServiceGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const cleanSlug = serviceForm.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-');
    if (cleanSlug.length < 2 || serviceForm.titleHi.trim().length < 2) {
      setFeedback({ type: 'error', text: 'कृपया मान्य स्लग (जैसे new-service) और हिंदी शीर्षक भरें।' });
      return;
    }

    const docsArray = serviceForm.documentsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20);
    const stepsArray = serviceForm.stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 15);

    setBusyMessage('सेवा विवरण सहेजा जा रहा है...');
    setFeedback(null);
    try {
      if (editingServiceId) {
        await updateDoc(doc(db, 'serviceGuides', editingServiceId), {
          slug: cleanSlug.slice(0, 60),
          titleHi: serviceForm.titleHi.trim().slice(0, 120),
          titleEn: serviceForm.titleEn.trim().slice(0, 120),
          summaryHi: serviceForm.summaryHi.trim().slice(0, 400),
          summaryEn: serviceForm.summaryEn.trim().slice(0, 400),
          documentsHi: docsArray,
          stepsHi: stepsArray,
          portalNoteHi: serviceForm.portalNoteHi.trim().slice(0, 300),
          order: Number(serviceForm.order) || 1,
          isActive: serviceForm.isActive,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(doc(db, 'serviceGuides', cleanSlug.replace(/-/g, '_')), {
          slug: cleanSlug.slice(0, 60),
          titleHi: serviceForm.titleHi.trim().slice(0, 120),
          titleEn: serviceForm.titleEn.trim().slice(0, 120),
          summaryHi: serviceForm.summaryHi.trim().slice(0, 400),
          summaryEn: serviceForm.summaryEn.trim().slice(0, 400),
          documentsHi: docsArray,
          stepsHi: stepsArray,
          portalNoteHi: serviceForm.portalNoteHi.trim().slice(0, 300),
          order: Number(serviceForm.order) || serviceGuides.length + 1,
          isActive: serviceForm.isActive,
          updatedAt: serverTimestamp(),
          authorUid: user.uid,
        });
      }
      setEditingServiceId(null);
      setServiceForm({
        slug: '',
        titleHi: '',
        titleEn: '',
        summaryHi: '',
        summaryEn: '',
        documentsText: '',
        stepsText: '',
        portalNoteHi: '',
        order: serviceGuides.length + 1,
        isActive: true,
      });
      await loadAdminCollections();
      onDataUpdated();
      setFeedback({ type: 'success', text: 'सेवा जानकारी सफलतापूर्वक सहेजी गई।' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'serviceGuides');
    } finally {
      setBusyMessage(null);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <Loader2 className="w-8 h-8 text-green-700 animate-spin" />
      </div>
    );
  }

  // Login Gate
  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-green-50/40 flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl border border-green-200 bg-white p-7 sm:p-8 shadow-sm space-y-6">
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:text-green-950 min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>वेबसाइट पर वापस जाएं</span>
          </button>

          <div>
            <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-800 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-slate-900">
              सुरक्षित एडमिन लॉगिन (Admin Panel)
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              केवल अधिकृत दुकान संचालक ({currentSettings.ownerName}) ही Google खाते से लॉगिन करके
              सूचनाएं, फोटो गैलरी, वितरण समय और संपर्क विवरण बदल सकते हैं।
            </p>
          </div>

          {user && !isAdmin && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 space-y-2">
              <p className="font-bold">अनुमति अस्वीकृत (Unauthorized Account)</p>
              <p>
                आपका खाता ({user.email}) एडमिन के रूप में अधिकृत नहीं है। कृपया अधिकृत Google
                खाते से साइन इन करें।
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 font-semibold text-rose-800 underline"
              >
                <LogOut className="w-4 h-4" />
                <span>लॉगआउट करें</span>
              </button>
            </div>
          )}

          {feedback && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
              {feedback.text}
            </div>
          )}

          {!user && (
            <button
              type="button"
              onClick={handleLogin}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-xl bg-green-700 px-5 py-3 text-base font-bold text-white hover:bg-green-800 transition-colors"
            >
              <LogIn className="w-5 h-5" />
              <span>Google से एडमिन लॉगिन करें</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const previewNotices = notices.length > 0 ? notices : DEFAULT_NOTICES;
  const previewGallery = gallery.length > 0 ? gallery : DEFAULT_GALLERY;
  const previewServices = serviceGuides.length > 0 ? serviceGuides : DEFAULT_SERVICE_GUIDES;

  return (
    <div className="min-h-screen bg-green-50/30 pb-16">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-green-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExitAdmin}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-green-200 px-3 py-1.5 text-xs sm:text-sm font-semibold text-green-900 hover:bg-green-50 whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>मुख्य साइट</span>
            </button>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
              एडमिन प्रबंधन पैनल
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="min-h-[40px] inline-flex items-center gap-2 rounded-xl border border-green-600 bg-green-50 px-3.5 py-2 text-xs sm:text-sm font-bold text-green-900 hover:bg-green-100 whitespace-nowrap"
            >
              <Eye className="w-4 h-4" />
              <span>वेबसाइट प्रीव्यू</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">लॉगआउट</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Cloud Seed Helper Banner if Firestore collections empty */}
        {(notices.length === 0 || gallery.length === 0 || serviceGuides.length === 0) && (
          <div className="rounded-2xl border border-green-300 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700">
                <p className="font-bold text-slate-900">Firestore प्रारंभिक डेटा सेटअप</p>
                <p>
                  डेटाबेस में अभी डिफ़ॉल्ट सूचनाएं/सेवाएं नहीं हैं। संपादन शुरू करने के लिए एक क्लिक में
                  प्रारंभिक डेटा सहेजें।
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSeedCloudDefaults}
              disabled={!!busyMessage}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2 text-sm font-bold text-white hover:bg-green-800 whitespace-nowrap shrink-0"
            >
              <Save className="w-4 h-4" />
              <span>डिफ़ॉल्ट डेटा सहेजें</span>
            </button>
          </div>
        )}

        {/* Feedback / Busy Status */}
        {busyMessage && (
          <div className="rounded-xl border border-green-200 bg-white px-4 py-3 flex items-center gap-2.5 text-sm font-semibold text-green-900">
            <Loader2 className="w-4 h-4 animate-spin text-green-700" />
            <span>{busyMessage}</span>
          </div>
        )}
        {feedback && (
          <div
            className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 text-sm font-medium ${
              feedback.type === 'success'
                ? 'border-green-300 bg-green-50 text-green-900'
                : 'border-rose-300 bg-rose-50 text-rose-900'
            }`}
          >
            <span>{feedback.text}</span>
            <button type="button" onClick={() => setFeedback(null)} aria-label="बंद करें">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Admin Section Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-green-200">
          {[
            { id: 'distribution' as const, label: 'वितरण व घोषणा', Icon: Settings },
            { id: 'notices' as const, label: 'सूचना पट्ट', Icon: Bell },
            { id: 'gallery' as const, label: 'गैलरी फोटो', Icon: ImageIcon },
            { id: 'services' as const, label: 'सेवा जानकारी', Icon: FileText },
            { id: 'contact' as const, label: 'संपर्क व लोकेशन', Icon: MapPin },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === id
                  ? 'bg-green-700 text-white'
                  : 'text-slate-700 hover:bg-green-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: Distribution & Announcements */}
        {activeTab === 'distribution' && (
          <form
            onSubmit={handleSaveSettings}
            className="rounded-3xl border border-green-200 bg-white p-6 space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900">
              राशन वितरण तिथि, समय एवं मुख्य घोषणा
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  वर्तमान वितरण स्थिति
                </label>
                <select
                  value={draftSettings.distributionStatus}
                  onChange={(e) =>
                    setDraftSettings({
                      ...draftSettings,
                      distributionStatus: e.target.value as DistributionStatus,
                    })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm bg-white"
                >
                  <option value="active">राशन वितरण चालू है (Active)</option>
                  <option value="upcoming">वितरण शीघ्र प्रारंभ होगा (Upcoming)</option>
                  <option value="closed">दुकान आज बंद है (Closed)</option>
                  <option value="server_issue">e-POS सर्वर / नेटवर्क समस्या (Server Issue)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  वितरण तिथि (Dates)
                </label>
                <input
                  type="text"
                  maxLength={120}
                  required
                  value={draftSettings.distributionDates}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, distributionDates: e.target.value })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  वितरण समय (Timing)
                </label>
                <input
                  type="text"
                  maxLength={120}
                  required
                  value={draftSettings.distributionTiming}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, distributionTiming: e.target.value })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  होमपेज मुख्य घोषणा (Homepage Announcement)
                </label>
                <textarea
                  rows={3}
                  maxLength={300}
                  value={draftSettings.heroAnnouncement}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, heroAnnouncement: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 p-3.5 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-green-600 px-5 py-2.5 text-sm font-bold text-green-900 hover:bg-green-50"
              >
                <Eye className="w-4 h-4" />
                <span>प्रकाशित करने से पहले प्रीव्यू देखें</span>
              </button>
              <button
                type="submit"
                disabled={!!busyMessage}
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-green-800"
              >
                <Save className="w-4 h-4" />
                <span>प्रकाशित करें (Publish)</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: Notices CRUD */}
        {activeTab === 'notices' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveNotice}
              className="lg:col-span-5 rounded-3xl border border-green-200 bg-white p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {editingNoticeId ? 'सूचना संपादित करें' : 'नई सूचना जोड़ें'}
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">श्रेणी</label>
                <select
                  value={noticeForm.category}
                  onChange={(e) =>
                    setNoticeForm({ ...noticeForm, category: e.target.value as NoticeCategory })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
                >
                  {NOTICE_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  शीर्षक (हिंदी) *
                </label>
                <input
                  type="text"
                  required
                  maxLength={160}
                  value={noticeForm.titleHi}
                  onChange={(e) => setNoticeForm({ ...noticeForm, titleHi: e.target.value })}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                  placeholder="जैसे: दिसंबर माह का राशन वितरण शुरू"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  शीर्षक (English - वैकल्पिक)
                </label>
                <input
                  type="text"
                  maxLength={160}
                  value={noticeForm.titleEn}
                  onChange={(e) => setNoticeForm({ ...noticeForm, titleEn: e.target.value })}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  विवरण (हिंदी) *
                </label>
                <textarea
                  rows={4}
                  required
                  maxLength={1000}
                  value={noticeForm.bodyHi}
                  onChange={(e) => setNoticeForm({ ...noticeForm, bodyHi: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                  placeholder="लाभार्थियों के लिए स्पष्ट संदेश लिखें..."
                />
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={noticeForm.isPinned}
                    onChange={(e) => setNoticeForm({ ...noticeForm, isPinned: e.target.checked })}
                    className="w-4 h-4 accent-green-700"
                  />
                  <span>प्रमुख सूचना पिन करें</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={noticeForm.isPublished}
                    onChange={(e) =>
                      setNoticeForm({ ...noticeForm, isPublished: e.target.checked })
                    }
                    className="w-4 h-4 accent-green-700"
                  />
                  <span>तुरंत प्रकाशित करें</span>
                </label>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={!!busyMessage}
                  className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-800"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingNoticeId ? 'अपडेट करें' : 'सूचना जोड़ें'}</span>
                </button>
                {editingNoticeId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNoticeId(null);
                      setNoticeForm({
                        titleHi: '',
                        titleEn: '',
                        bodyHi: '',
                        bodyEn: '',
                        category: 'distribution_started',
                        isPinned: false,
                        isPublished: true,
                      });
                    }}
                    className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700"
                  >
                    रद्द करें
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="rounded-2xl border border-green-100 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-slate-500">
                      <span className="text-green-800 font-semibold">
                        {NOTICE_CATEGORIES.find((c) => c.value === n.category)?.label}
                      </span>
                      <span className="mx-1.5">·</span>
                      <span>{n.isPublished ? 'प्रकाशित' : 'ड्राफ्ट (अप्रकाशित)'}</span>
                      {n.isPinned && (
                        <>
                          <span className="mx-1.5">·</span>
                          <span className="text-amber-700 font-semibold">पिन किया गया</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{n.titleHi}</h3>
                    <p className="text-sm text-slate-600 line-clamp-3">{n.bodyHi}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNoticeId(n.id);
                        setNoticeForm({
                          titleHi: n.titleHi,
                          titleEn: n.titleEn,
                          bodyHi: n.bodyHi,
                          bodyEn: n.bodyEn,
                          category: n.category,
                          isPinned: n.isPinned,
                          isPublished: n.isPublished,
                        });
                      }}
                      className="min-h-[40px] min-w-[40px] rounded-xl border border-green-200 flex items-center justify-center text-green-800 hover:bg-green-50"
                      aria-label="संपादित करें"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteNotice(n.id)}
                      className="min-h-[40px] min-w-[40px] rounded-xl border border-rose-200 flex items-center justify-center text-rose-700 hover:bg-rose-50"
                      aria-label="हटाएं"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Gallery CRUD + Storage + Compression */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveGalleryPhoto}
              className="lg:col-span-5 rounded-3xl border border-green-200 bg-white p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {editingPhotoId ? 'फोटो विवरण बदलें' : 'नया फोटो अपलोड करें'}
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  फोटो चुनें (स्वतः संपीड़ित होगा)
                </label>
                <label className="flex items-center justify-center gap-2 min-h-[52px] rounded-xl border border-dashed border-green-400 bg-green-50/40 px-4 py-3 text-sm font-semibold text-green-900 cursor-pointer hover:bg-green-50">
                  <Upload className="w-4 h-4" />
                  <span>{photoFile ? photoFile.name : 'मोबाइल / कंप्यूटर से फोटो चुनें'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0] || null;
                      setPhotoFile(f);
                      if (f) {
                        setPhotoPreviewInfo(`चयनित आकार: ${Math.round(f.size / 1024)} KB`);
                      }
                    }}
                  />
                </label>
                {photoPreviewInfo && (
                  <p className="mt-1 text-xs text-green-800">{photoPreviewInfo}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">श्रेणी</label>
                <select
                  value={photoForm.category}
                  onChange={(e) =>
                    setPhotoForm({ ...photoForm, category: e.target.value as GalleryCategory })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-white"
                >
                  {GALLERY_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  फोटो शीर्षक (हिंदी) *
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={photoForm.titleHi}
                  onChange={(e) => setPhotoForm({ ...photoForm, titleHi: e.target.value })}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  विवरण (Caption)
                </label>
                <textarea
                  rows={2}
                  maxLength={300}
                  value={photoForm.captionHi}
                  onChange={(e) => setPhotoForm({ ...photoForm, captionHi: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={photoForm.isPublished}
                  onChange={(e) => setPhotoForm({ ...photoForm, isPublished: e.target.checked })}
                  className="w-4 h-4 accent-green-700"
                />
                <span>गैलरी में प्रकाशित करें</span>
              </label>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={!!busyMessage}
                  className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-800"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingPhotoId ? 'अपडेट करें' : 'अपलोड व सहेजें'}</span>
                </button>
                {editingPhotoId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPhotoId(null);
                      setPhotoFile(null);
                      setPhotoForm({
                        titleHi: '',
                        titleEn: '',
                        category: 'shop',
                        captionHi: '',
                        imageUrl: '',
                        storagePath: '',
                        isPublished: true,
                      });
                    }}
                    className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700"
                  >
                    रद्द
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gallery.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-2xl border border-green-100 bg-white overflow-hidden"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.titleHi}
                    referrerPolicy="no-referrer"
                    className="w-full h-40 object-cover bg-green-50"
                  />
                  <div className="p-4 space-y-2">
                    <div className="text-xs text-slate-500">
                      <span className="font-semibold text-green-800">
                        {GALLERY_CATEGORIES.find((c) => c.value === photo.category)?.label}
                      </span>
                      <span className="mx-1.5">·</span>
                      <span>{photo.isPublished ? 'प्रकाशित' : 'ड्राफ्ट'}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{photo.titleHi}</h3>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPhotoId(photo.id);
                          setPhotoForm({
                            titleHi: photo.titleHi,
                            titleEn: photo.titleEn,
                            category: photo.category,
                            captionHi: photo.captionHi,
                            imageUrl: photo.imageUrl,
                            storagePath: photo.storagePath,
                            isPublished: photo.isPublished,
                          });
                        }}
                        className="min-h-[38px] px-3 rounded-lg border border-green-200 text-xs font-semibold text-green-900 hover:bg-green-50"
                      >
                        संपादित
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePhoto(photo)}
                        className="min-h-[38px] px-3 rounded-lg border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                      >
                        हटाएं
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Service Information Editor */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveServiceGuide}
              className="lg:col-span-6 rounded-3xl border border-green-200 bg-white p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {editingServiceId ? 'सेवा जानकारी संपादित करें' : 'नई सेवा जोड़ें'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    स्लग (a-z, 0-9, -) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    disabled={!!editingServiceId}
                    value={serviceForm.slug}
                    onChange={(e) => setServiceForm({ ...serviceForm, slug: e.target.value })}
                    className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 text-sm disabled:bg-slate-100"
                    placeholder="e-kyc-info"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">क्रम</label>
                  <input
                    type="number"
                    value={serviceForm.order}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, order: Number(e.target.value) })
                    }
                    className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  सेवा शीर्षक (हिंदी) *
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={serviceForm.titleHi}
                  onChange={(e) => setServiceForm({ ...serviceForm, titleHi: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  संक्षिप्त विवरण (हिंदी) *
                </label>
                <textarea
                  rows={2}
                  required
                  maxLength={400}
                  value={serviceForm.summaryHi}
                  onChange={(e) => setServiceForm({ ...serviceForm, summaryHi: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  दस्तावेज़ सूची (प्रत्येक लाइन में एक दस्तावेज़)
                </label>
                <textarea
                  rows={5}
                  value={serviceForm.documentsText}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, documentsText: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  प्रक्रिया के चरण (प्रत्येक लाइन में एक चरण)
                </label>
                <textarea
                  rows={3}
                  value={serviceForm.stepsText}
                  onChange={(e) => setServiceForm({ ...serviceForm, stepsText: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={serviceForm.isActive}
                  onChange={(e) => setServiceForm({ ...serviceForm, isActive: e.target.checked })}
                  className="w-4 h-4 accent-green-700"
                />
                <span>वेबसाइट पर दिखाएं (Active)</span>
              </label>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={!!busyMessage}
                  className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-800"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingServiceId ? 'सेवा अपडेट करें' : 'सेवा जोड़ें'}</span>
                </button>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={() => setEditingServiceId(null)}
                    className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700"
                  >
                    रद्द
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-6 space-y-3">
              {serviceGuides.map((guide) => (
                <div
                  key={guide.id}
                  className="rounded-2xl border border-green-100 bg-white p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      क्रम {guide.order} · {guide.isActive ? 'सक्रिय' : 'निष्क्रिय'} · दस्तावेज़:{' '}
                      {guide.documentsHi.length}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{guide.titleHi}</h3>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">{guide.summaryHi}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingServiceId(guide.id);
                      setServiceForm({
                        slug: guide.slug,
                        titleHi: guide.titleHi,
                        titleEn: guide.titleEn,
                        summaryHi: guide.summaryHi,
                        summaryEn: guide.summaryEn,
                        documentsText: guide.documentsHi.join('\n'),
                        stepsText: guide.stepsHi.join('\n'),
                        portalNoteHi: guide.portalNoteHi,
                        order: guide.order,
                        isActive: guide.isActive,
                      });
                    }}
                    className="min-h-[40px] min-w-[40px] rounded-xl border border-green-200 flex items-center justify-center text-green-800 hover:bg-green-50 shrink-0"
                    aria-label="संपादित करें"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Contact, WhatsApp Group & Location */}
        {activeTab === 'contact' && (
          <form
            onSubmit={handleSaveSettings}
            className="rounded-3xl border border-green-200 bg-white p-6 space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900">
              संपर्क, व्हाट्सएप ग्रुप लिंक और दुकान लोकेशन
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  संचालक का नाम
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={draftSettings.ownerName}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, ownerName: e.target.value })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  फोन नंबर
                </label>
                <input
                  type="text"
                  required
                  maxLength={20}
                  value={draftSettings.phone}
                  onChange={(e) => setDraftSettings({ ...draftSettings, phone: e.target.value })}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  व्हाट्सएप नंबर (देश कोड 91 सहित)
                </label>
                <input
                  type="text"
                  required
                  maxLength={15}
                  value={draftSettings.whatsappNumber}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, whatsappNumber: e.target.value })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  व्हाट्सएप ग्रुप आमंत्रण लिंक (Group Invite URL)
                </label>
                <input
                  type="url"
                  maxLength={300}
                  value={draftSettings.whatsappGroupUrl}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, whatsappGroupUrl: e.target.value })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                  placeholder="https://chat.whatsapp.com/..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  पता (हिंदी में)
                </label>
                <input
                  type="text"
                  required
                  maxLength={250}
                  value={draftSettings.addressHindi}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, addressHindi: e.target.value })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Address (English)
                </label>
                <input
                  type="text"
                  required
                  maxLength={250}
                  value={draftSettings.address}
                  onChange={(e) => setDraftSettings({ ...draftSettings, address: e.target.value })}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  अक्षांश (Latitude)
                </label>
                <input
                  type="number"
                  step="any"
                  required
                  value={draftSettings.latitude}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, latitude: Number(e.target.value) })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  देशांतर (Longitude)
                </label>
                <input
                  type="number"
                  step="any"
                  required
                  value={draftSettings.longitude}
                  onChange={(e) =>
                    setDraftSettings({ ...draftSettings, longitude: Number(e.target.value) })
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-green-600 px-5 py-2.5 text-sm font-bold text-green-900 hover:bg-green-50"
              >
                <Eye className="w-4 h-4" />
                <span>प्रीव्यू देखें</span>
              </button>
              <button
                type="submit"
                disabled={!!busyMessage}
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-green-800"
              >
                <Save className="w-4 h-4" />
                <span>संपर्क और लोकेशन प्रकाशित करें</span>
              </button>
            </div>
          </form>
        )}
      </main>

      {/* Preview Website Before Publishing Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex flex-col">
          <div className="bg-green-900 text-white px-4 sm:px-6 h-14 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Eye className="w-4 h-4" />
              <span>वेबसाइट लाइव प्रीव्यू (ड्राफ्ट बदलाव सहित)</span>
            </div>
            <button
              type="button"
              onClick={() => setShowPreview(false)}
              className="min-h-[38px] inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs sm:text-sm font-semibold hover:bg-white/25"
            >
              <X className="w-4 h-4" />
              <span>प्रीव्यू बंद करें</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto bg-white">
            <HeroSection settings={draftSettings} />
            <NoticeBoardSection notices={previewNotices} settings={draftSettings} />
            <ServicesSection
              serviceGuides={previewServices}
              selectedSlug="new-ration-card"
              onSelectSlug={() => {}}
              onJumpToNotices={() => {}}
            />
            <GallerySection photos={previewGallery} />
            <WhatsAppSection settings={draftSettings} />
            <LocationAndContactSection settings={draftSettings} />
          </div>
        </div>
      )}
    </div>
  );
};
