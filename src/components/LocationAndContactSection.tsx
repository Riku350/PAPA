import React, { useCallback, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Phone, User } from 'lucide-react';
import type { SiteSettings } from '../types';
import { WhatsAppIcon } from './LogoEmblem';

interface LocationAndContactSectionProps {
  settings: SiteSettings;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

const ShopMapInner: React.FC<{ settings: SiteSettings; directionsUrl: string }> = ({
  settings,
  directionsUrl,
}) => {
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleClose = useCallback(() => setInfoOpen(false), []);
  const position = {
    lat: Number(settings.latitude) || 26.8085,
    lng: Number(settings.longitude) || 84.5162,
  };

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-green-50/60">
        <MapPin className="w-10 h-10 text-green-700" />
        <h3 className="mt-3 text-lg font-bold text-slate-900">{settings.shopName}</h3>
        <p className="mt-1 text-sm text-slate-600 max-w-sm">{settings.address}</p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
        >
          <Navigation className="w-4 h-4" />
          <span>Google Maps पर खोलें</span>
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={position}
      center={position}
      defaultZoom={15}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={settings.shopName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#15803d" borderColor="#14532d" glyphColor="#ffffff" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={handleClose} maxWidth={260}>
          <div className="p-1 text-slate-900">
            <p className="font-bold text-sm">{settings.shopName}</p>
            <p className="text-xs text-slate-600 mt-1">{settings.addressHindi}</p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs font-bold text-green-700 underline"
            >
              दिशा-निर्देश देखें →
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const LocationAndContactSection: React.FC<LocationAndContactSectionProps> = ({
  settings,
}) => {
  const cleanPhone = settings.phone.replace(/\s+/g, '');
  const cleanWa = settings.whatsappNumber.replace(/\D/g, '') || '919955640355';
  const lat = Number(settings.latitude) || 26.8085;
  const lng = Number(settings.longitude) || 84.5162;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${lat},${lng}`
  )}&destination_place_id=&travelmode=driving`;

  return (
    <section id="contact" className="py-12 sm:py-16 border-t border-green-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-green-800">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>स्थान एवं संपर्क जानकारी</span>
          </div>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
            दुकान का पता और सीधा संपर्क
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Google Map */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-green-200 bg-green-50/40 flex flex-col">
            <div className="w-full h-[320px] sm:h-[380px] relative">
              {MAPS_API_KEY ? (
                <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="hi" region="IN">
                  <ShopMapInner settings={settings} directionsUrl={directionsUrl} />
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-green-50/60">
                  <MapPin className="w-10 h-10 text-green-700" />
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{settings.shopName}</h3>
                  <p className="mt-1 text-sm text-slate-600 max-w-md">{settings.address}</p>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 bg-white border-t border-green-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-sm text-slate-700">
                <p className="font-bold text-slate-900">{settings.addressHindi}</p>
                <p className="text-xs text-slate-500 mt-0.5">{settings.address}</p>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>दिशा-निर्देश (Get Directions)</span>
              </a>
            </div>
          </div>

          {/* Contact Details Card */}
          <div className="lg:col-span-5 rounded-3xl border border-green-200 bg-green-50/35 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-green-800">दुकान संचालक (Ration Dealer)</p>
                <div className="mt-1.5 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-green-100 text-green-800 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{settings.ownerName}</h3>
                    <p className="text-sm text-slate-600">{settings.shopName}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-green-200/70 space-y-3 text-sm sm:text-base text-slate-700">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500">मोबाइल एवं व्हाट्सएप नंबर</p>
                    <p className="font-bold text-slate-900 tabular-nums text-lg">{settings.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-green-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500">पूर्ण पता</p>
                    <p className="font-medium text-slate-900">{settings.addressHindi}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{settings.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={`tel:${cleanPhone}`}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-xl bg-green-700 px-5 py-3 text-base font-bold text-white hover:bg-green-800 transition-colors"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>अभी कॉल करें (Call Now)</span>
              </a>

              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#16a34a] px-5 py-3 text-base font-bold text-white hover:bg-[#15803d] transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>व्हाट्सएप करें (WhatsApp Now)</span>
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-green-200 bg-white px-5 py-2.5 text-sm font-semibold text-green-900 hover:bg-green-50 transition-colors"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Google Maps से रास्ता देखें</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
