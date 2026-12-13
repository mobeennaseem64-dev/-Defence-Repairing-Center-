import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle, Phone, Settings2 } from 'lucide-react';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { ServicesSection } from './components/ServicesSection';
import { RepairEstimator } from './components/RepairEstimator';
import { BookingSection } from './components/BookingSection';
import { ShopSettingsModal } from './components/ShopSettingsModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { DrcLogo } from './components/DrcLogo';
import {
  BUILDING_MAINTENANCE_SERVICES,
  buildWhatsAppUrl,
  CARD_SERVICES_LIST,
  DEFAULT_SHOP_PROFILE,
  HERO_METRICS,
  WORKSHOP_STEPS,
  type Language,
  type RepairService,
  type ShopProfile,
} from './data/shopData';

interface BookingPrefill {
  equipmentLabel: string;
  faultLabel: string;
  serviceMode: 'shop' | 'home';
  estimateSummary?: string;
}

const PROFILE_STORAGE_KEY = 'drc_shop_profile_v2';
const LANG_STORAGE_KEY = 'drc_lang_v1';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });

  const [shopProfile, setShopProfile] = useState<ShopProfile>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      return raw
        ? { ...DEFAULT_SHOP_PROFILE, ...(JSON.parse(raw) as Partial<ShopProfile>) }
        : DEFAULT_SHOP_PROFILE;
    } catch {
      return DEFAULT_SHOP_PROFILE;
    }
  });

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const isUr = language === 'ur';

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage error
    }
  };

  const handleSaveProfile = (nextProfile: ShopProfile) => {
    setShopProfile(nextProfile);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    } catch {
      // Ignore storage error
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (service: RepairService) => {
    const serviceMap: Record<string, string> = {
      'ac-services': 'AC Repairing / Service / Installation',
      'motor-winding-ups': 'Motor Winding / Water Pump',
      'fridge-dispenser': 'Fridge / Deep Freezer',
      'washing-machine': 'Washing Machine',
      'geyser-heater': 'Geyser / Electric Heater',
      'oven-iron': 'Microwave Oven',
      'building-electrical-plumbing': 'Building Maintenance — Electrical Work',
      'building-civil-trades': 'Building Maintenance — Masonry & Civil',
    };

    setBookingPrefill({
      equipmentLabel: serviceMap[service.id] ?? 'AC Repairing / Service / Installation',
      faultLabel: service.faultsSolved[language][0] ?? service.title[language],
      serviceMode:
        service.id === 'ac-services' || service.category === 'maintenance' ? 'home' : 'shop',
      estimateSummary: `${service.turnaround[language]} · ${service.warranty[language]}`,
    });
    scrollToSection('booking');
  };

  const handleSelectDirectoryItem = (item: { name: string; ur: string; bookingValue: string }) => {
    setBookingPrefill({
      equipmentLabel: item.bookingValue,
      faultLabel: isUr
        ? `${item.ur} ki checking / repairing karwani hai`
        : `Service or repair needed for ${item.name}`,
      serviceMode: item.name.startsWith('AC') ? 'home' : 'shop',
      estimateSummary: isUr ? item.ur : item.name,
    });
    scrollToSection('booking');
  };

  const handleSelectBuildingItem = (item: {
    number: string;
    titleEn: string;
    titleUr: string;
    bookingValue: string;
  }) => {
    setBookingPrefill({
      equipmentLabel: item.bookingValue,
      faultLabel: isUr
        ? `${item.titleUr} ke liye site visit chahiye`
        : `${item.titleEn} site maintenance service needed`,
      serviceMode: 'home',
      estimateSummary: `${item.titleEn} · ${item.titleUr}`,
    });
    scrollToSection('booking');
  };

  const handleApplyEstimate = (payload: BookingPrefill) => {
    setBookingPrefill(payload);
    scrollToSection('booking');
  };

  const primaryTelHref = `tel:${shopProfile.phoneDisplay.replace(/\s+/g, '')}`;
  const secondaryTelHref = `tel:${shopProfile.secondaryPhoneDisplay.replace(/\s+/g, '')}`;
  const heroWhatsAppUrl = buildWhatsAppUrl(
    shopProfile.whatsappDigits,
    `Assalam-o-Alaikum ${shopProfile.ownerName} (${shopProfile.name}), I need appliance repair service.`,
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        shopName={shopProfile.name}
        language={language}
        onBookClick={() => scrollToSection('booking')}
      />

      <main className="flex-1">
        {/* Hero Split + 4-Column Strip */}
        <section className="py-10 sm:py-16 lg:py-20 bg-[#F8FAFC]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <p className="text-xs sm:text-sm font-medium text-slate-600">
                <span>{shopProfile.ownerName}</span>
                <span className="mx-2 text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span>{shopProfile.cityRegion}</span>
                <span className="mx-2 text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span>{isUr ? 'Tamam Companies ka Kaam' : 'We Deal In All Companies'}</span>
              </p>

              <div
                role="group"
                aria-label="Language switch"
                className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => handleLanguageChange('en')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'en'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange('ur')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'ur'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Roman Urdu / Hindi
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold tracking-tight text-slate-900 leading-[1.08] [text-wrap:balance] max-w-xl">
                  {isUr
                    ? 'AC, Fridge, Motor Winding aur har appliance ki bharosay-mand repairing'
                    : 'AC, refrigeration, motor winding & home appliance repair in DHA Phase II'}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-5 max-w-xl">
                  {isUr
                    ? `${shopProfile.name} (${shopProfile.ownerName}) — Sector J, DHA Phase II Islamabad mein AC, fridge, motor winding, UPS aur tamam appliances ke sath Complete Building Maintenance Services (Electrician, Plumber, Carpenter, Mistri, Painter & Civil) ka mukammal kaam.`
                    : `${shopProfile.name}, led by ${shopProfile.ownerName} in Sector J, DHA Phase II Islamabad. We deal in all companies for AC, fridge, UPS & motor winding, plus Complete Building Maintenance Services (Electrical, Plumbing, Carpentry, Masonry, Painting & Civil).`}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('booking')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B91C1C]"
                  >
                    <span>{isUr ? 'Repair Book Karein' : 'Book a Repair'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={heroWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{isUr ? 'WhatsApp Par Raabta' : 'WhatsApp Inquiry'}</span>
                  </a>

                  <a
                    href="#repair-guide"
                    className="px-3 py-3 text-sm font-semibold text-slate-800 hover:text-slate-950 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    {isUr ? 'Fault Guide Dekhein' : 'Fault Guide'}
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                  <a
                    href={primaryTelHref}
                    className="inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-[#B91C1C] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{shopProfile.phoneDisplay}</span>
                  </a>
                  <a
                    href={secondaryTelHref}
                    className="inline-flex items-center gap-2 font-medium text-slate-700 hover:text-[#B91C1C] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{shopProfile.secondaryPhoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
                  <ResilientImage
                    src="/src/assets/images/hero_repair_workbench_1797156030612.jpg"
                    alt="Technician performing digital multimeter diagnostics at Defence Repairing Center in DHA Phase II Islamabad"
                    fallbackTitle={`${shopProfile.name} Workbench`}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                    <p className="text-xs font-mono text-red-300 tabular-nums">
                      {shopProfile.ownerName} · Sector J, Plaza # 35, DHA Phase II
                    </p>
                    <p className="text-sm sm:text-base font-medium mt-1">
                      {isUr
                        ? 'Near Zarkon Hardware Store — Tamam companies ke AC aur appliances ki repair'
                        : 'Near Zarkon Hardware Store — Component-level repair for all major brands'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Metric Strip */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-white border border-slate-200 rounded-xl p-6">
              {HERO_METRICS.map((metric, idx) => (
                <div
                  key={metric.value}
                  className={idx > 0 ? 'lg:border-l lg:border-slate-200 lg:pl-6' : ''}
                >
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 mt-1">
                    {metric.label[language]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities & Services Bento */}
        <ServicesSection language={language} onSelectService={handleSelectService} />

        {/* Interactive Fault Guide */}
        <RepairEstimator
          language={language}
          whatsappDigits={shopProfile.whatsappDigits}
          onApplyEstimate={handleApplyEstimate}
        />

        {/* Workshop Standard & All 12 Visiting Card Services Directory */}
        <section id="workshop" className="py-16 sm:py-24 bg-[#0F172A] text-white border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium tracking-wide text-red-400 mb-2">
                {isUr ? 'Kaam ka Mayar' : 'Workshop Standard'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                {isUr
                  ? 'Har company ki machine ka tasalli-bakhsh kaam'
                  : 'Every appliance tested carefully under Syed Amir Shah supervision'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-14 border-b border-slate-800">
              {WORKSHOP_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-900/80 border border-slate-800 rounded-xl p-6"
                >
                  <span className="font-mono text-sm font-semibold text-red-400 tabular-nums">
                    {item.step}.
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white mt-2 mb-3">
                    {item.title[language]}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.detail[language]}</p>
                </div>
              ))}
            </div>

            {/* Complete 12-Service Directory matching the Visiting Card */}
            <div className="pt-14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-medium tracking-wide text-red-400 mb-2">
                    {isUr ? 'Hamari Tamam 12 Services' : 'Complete Service Directory'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {isUr
                      ? 'Jis cheez ki repair karwani ho us par click karein'
                      : 'Select any service below to book or inquire'}
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  We Deal In All Companies · DHA Phase II, Islamabad
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {CARD_SERVICES_LIST.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleSelectDirectoryItem(item)}
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 bg-slate-900/70 hover:bg-slate-800 border border-slate-800 hover:border-red-500/50 rounded-lg text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="block font-mono text-[11px] text-slate-400 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="block text-sm font-semibold text-white mt-0.5">
                        {isUr ? item.ur : item.name}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-red-400 shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Complete Building Maintenance Services (8 Trades) */}
            <div className="pt-14 mt-14 border-t border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-medium tracking-wide text-red-400 mb-2">
                    {isUr ? 'Tamam Building Maintenance Kaam' : 'Complete Trades & Site Maintenance'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    Complete Building Maintenance Services
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Residential &amp; Commercial · DHA Phase II, Islamabad
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {BUILDING_MAINTENANCE_SERVICES.map((item) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => handleSelectBuildingItem(item)}
                    className="group flex items-center justify-between gap-3 px-4 py-4 bg-slate-900/70 hover:bg-slate-800 border border-slate-800 hover:border-red-500/50 rounded-lg text-left transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="block font-mono text-[11px] text-red-400 tabular-nums">
                        {item.number}
                      </span>
                      <span className="block text-sm font-semibold text-white mt-0.5">
                        {item.titleEn}
                      </span>
                      <span className="block text-xs text-slate-300 mt-0.5">
                        {item.titleUr}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-red-400 shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Booking Form & Local Ticket Tracker */}
        <BookingSection
          language={language}
          shopProfile={shopProfile}
          onOpenSettings={() => setSettingsOpen(true)}
          prefill={bookingPrefill}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <DrcLogo className="w-11 h-11 shrink-0" />
            <div>
              <p className="font-display text-base font-bold text-slate-900">
                {shopProfile.name} · {shopProfile.ownerName}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {shopProfile.location} · {shopProfile.phoneDisplay} / {shopProfile.secondaryPhoneDisplay}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#services" className="hover:text-slate-900 transition-colors">
              Services
            </a>
            <a href="#repair-guide" className="hover:text-slate-900 transition-colors">
              Fault Guide
            </a>
            <a href="#workshop" className="hover:text-slate-900 transition-colors">
              Workshop
            </a>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#B91C1C] hover:text-[#991B1B] font-semibold cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isUr ? 'Dukan Ki Details Badlein' : 'Edit Shop Info'}</span>
            </button>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {shopProfile.name}
          </p>
        </div>
      </footer>

      <ShopSettingsModal
        key={`${settingsOpen}-${shopProfile.phoneDisplay}-${shopProfile.ownerName}`}
        isOpen={settingsOpen}
        language={language}
        profile={shopProfile}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveProfile}
      />

      <WhatsAppWidget language={language} shopProfile={shopProfile} />
    </div>
  );
}
