import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, limit, query, where } from 'firebase/firestore';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationAndContactSection } from './components/LocationAndContactSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { NoticeBoardSection } from './components/NoticeBoardSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppSection } from './components/WhatsAppSection';
import {
  DEFAULT_GALLERY,
  DEFAULT_NOTICES,
  DEFAULT_SERVICE_GUIDES,
  DEFAULT_SITE_SETTINGS,
} from './data/defaultData';
import { auth, checkIsAdmin, db } from './lib/firebase';
import type { ActiveSection, GalleryPhoto, Notice, ServiceGuide, SiteSettings } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>(() =>
    window.location.hash === '#admin' ? 'admin' : 'home'
  );
  const [selectedServiceSlug, setSelectedServiceSlug] = useState('new-ration-card');

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [notices, setNotices] = useState<Notice[]>(DEFAULT_NOTICES);
  const [gallery, setGallery] = useState<GalleryPhoto[]>(DEFAULT_GALLERY);
  const [serviceGuides, setServiceGuides] = useState<ServiceGuide[]>(DEFAULT_SERVICE_GUIDES);
  const [loadingPublicData, setLoadingPublicData] = useState(true);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminOk = await checkIsAdmin(nextUser);
        setIsAdmin(adminOk);
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const fetchPublicData = useCallback(async () => {
    setLoadingPublicData(true);
    try {
      const [settingsSnap, noticesSnap, gallerySnap, servicesSnap] = await Promise.all([
        getDoc(doc(db, 'settings', 'siteConfig')),
        getDocs(
          query(
            collection(db, 'notices'),
            where('isPublished', '==', true),
            limit(50)
          )
        ),
        getDocs(
          query(
            collection(db, 'gallery'),
            where('isPublished', '==', true),
            limit(50)
          )
        ),
        getDocs(
          query(
            collection(db, 'serviceGuides'),
            where('isActive', '==', true),
            limit(30)
          )
        ),
      ]);

      if (settingsSnap.exists()) {
        setSettings({
          ...DEFAULT_SITE_SETTINGS,
          ...(settingsSnap.data() as Partial<SiteSettings>),
        });
      }

      if (!noticesSnap.empty) {
        const list = noticesSnap.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<Notice, 'id'>),
          }))
          .sort((a, b) => {
            const ta = a.createdAt?.toMillis?.() ?? 0;
            const tb = b.createdAt?.toMillis?.() ?? 0;
            return tb - ta;
          });
        setNotices(list);
      } else {
        setNotices(DEFAULT_NOTICES);
      }

      if (!gallerySnap.empty) {
        const list = gallerySnap.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<GalleryPhoto, 'id'>),
          }))
          .sort((a, b) => {
            const ta = a.createdAt?.toMillis?.() ?? 0;
            const tb = b.createdAt?.toMillis?.() ?? 0;
            return tb - ta;
          });
        setGallery(list);
      } else {
        setGallery(DEFAULT_GALLERY);
      }

      if (!servicesSnap.empty) {
        const list = servicesSnap.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ServiceGuide, 'id'>),
          }))
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        setServiceGuides(list);
      } else {
        setServiceGuides(DEFAULT_SERVICE_GUIDES);
      }
    } catch (error) {
      console.warn('Using bundled default content (Firestore public read fallback):', error);
    } finally {
      setLoadingPublicData(false);
    }
  }, []);

  useEffect(() => {
    void fetchPublicData();
  }, [fetchPublicData]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setActiveSection('admin');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (section: ActiveSection) => {
    setActiveSection(section);
    if (section === 'admin') {
      window.location.hash = '#admin';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', '#');
    }
    requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  if (activeSection === 'admin') {
    return (
      <>
        <AdminPanel
          user={user}
          isAdmin={isAdmin}
          authReady={authReady}
          currentSettings={settings}
          onExitAdmin={() => handleNavigate('home')}
          onDataUpdated={() => void fetchPublicData()}
        />
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        shopName={settings.shopName}
        phone={settings.phone}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        <HeroSection settings={settings} />

        <NoticeBoardSection
          notices={notices}
          settings={settings}
          loading={loadingPublicData}
        />

        <ServicesSection
          serviceGuides={serviceGuides}
          selectedSlug={selectedServiceSlug}
          onSelectSlug={setSelectedServiceSlug}
          onJumpToNotices={() => handleNavigate('notices')}
        />

        <GallerySection photos={gallery} loading={loadingPublicData} />

        <WhatsAppSection settings={settings} />

        <LocationAndContactSection settings={settings} />
      </main>

      <Footer settings={settings} onOpenAdmin={() => handleNavigate('admin')} />

      <MobileBottomNav activeSection={activeSection} onNavigate={handleNavigate} />

      <OfflineIndicator />
    </div>
  );
}
