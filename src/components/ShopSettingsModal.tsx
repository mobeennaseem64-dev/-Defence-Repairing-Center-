import { useState, type FormEvent } from 'react';
import { X, RotateCcw, Download, Image as ImageIcon } from 'lucide-react';
import { DEFAULT_SHOP_PROFILE, type Language, type ShopProfile } from '../data/shopData';

const GOOGLE_WORKSHOP_PHOTOS = [
  {
    src: '/src/assets/images/drc_google_cover_photo_1797199422872.jpg',
    filename: 'defence_repairing_workshop_cover.jpg',
    titleEn: 'Workshop Cover Photo',
    titleUr: 'Dukan Cover Photo',
  },
  {
    src: '/src/assets/images/drc_google_service_photo_1797199424727.jpg',
    filename: 'defence_repairing_technician.jpg',
    titleEn: 'Technician & Repair Photo',
    titleUr: 'Technician Repairing Photo',
  },
];

interface ShopSettingsModalProps {
  isOpen: boolean;
  language: Language;
  profile: ShopProfile;
  onClose: () => void;
  onSave: (next: ShopProfile) => void;
}

export function ShopSettingsModal({
  isOpen,
  language,
  profile,
  onClose,
  onSave,
}: ShopSettingsModalProps) {
  const [name, setName] = useState(profile.name);
  const [ownerName, setOwnerName] = useState(profile.ownerName);
  const [phoneDisplay, setPhoneDisplay] = useState(profile.phoneDisplay);
  const [secondaryPhoneDisplay, setSecondaryPhoneDisplay] = useState(
    profile.secondaryPhoneDisplay,
  );
  const [whatsappDigits, setWhatsappDigits] = useState(profile.whatsappDigits);
  const [location, setLocation] = useState(profile.location);
  const [hoursWeekday, setHoursWeekday] = useState(profile.hoursWeekday);

  if (!isOpen) return null;

  const isUr = language === 'ur';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      ...profile,
      name: name.trim() || DEFAULT_SHOP_PROFILE.name,
      ownerName: ownerName.trim() || DEFAULT_SHOP_PROFILE.ownerName,
      phoneDisplay: phoneDisplay.trim() || DEFAULT_SHOP_PROFILE.phoneDisplay,
      secondaryPhoneDisplay:
        secondaryPhoneDisplay.trim() || DEFAULT_SHOP_PROFILE.secondaryPhoneDisplay,
      whatsappDigits: whatsappDigits.replace(/\D/g, '') || DEFAULT_SHOP_PROFILE.whatsappDigits,
      location: location.trim() || DEFAULT_SHOP_PROFILE.location,
      hoursWeekday: hoursWeekday.trim() || DEFAULT_SHOP_PROFILE.hoursWeekday,
    });
    onClose();
  };

  const handleReset = () => {
    setName(DEFAULT_SHOP_PROFILE.name);
    setOwnerName(DEFAULT_SHOP_PROFILE.ownerName);
    setPhoneDisplay(DEFAULT_SHOP_PROFILE.phoneDisplay);
    setSecondaryPhoneDisplay(DEFAULT_SHOP_PROFILE.secondaryPhoneDisplay);
    setWhatsappDigits(DEFAULT_SHOP_PROFILE.whatsappDigits);
    setLocation(DEFAULT_SHOP_PROFILE.location);
    setHoursWeekday(DEFAULT_SHOP_PROFILE.hoursWeekday);
    onSave(DEFAULT_SHOP_PROFILE);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shop-settings-title"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-lg p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <h2 id="shop-settings-title" className="font-display text-xl font-semibold text-slate-900">
            {isUr ? 'Dukan ki Details Update Karein' : 'Customize Shop Contact Details'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="shop-name-input" className="block text-sm font-semibold text-slate-900 mb-1">
                {isUr ? 'Dukan ka Naam' : 'Shop Name'}
              </label>
              <input
                id="shop-name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
              />
            </div>

            <div>
              <label htmlFor="shop-owner-input" className="block text-sm font-semibold text-slate-900 mb-1">
                {isUr ? 'Malik / Contact Naam' : 'Owner / Contact Name'}
              </label>
              <input
                id="shop-owner-input"
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="shop-phone-input" className="block text-sm font-semibold text-slate-900 mb-1">
                {isUr ? 'Primary / WhatsApp Number' : 'Primary / WhatsApp Number'}
              </label>
              <input
                id="shop-phone-input"
                type="text"
                value={phoneDisplay}
                onChange={(e) => setPhoneDisplay(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
              />
            </div>

            <div>
              <label htmlFor="shop-phone2-input" className="block text-sm font-semibold text-slate-900 mb-1">
                {isUr ? 'Doosra Number' : 'Secondary Phone Number'}
              </label>
              <input
                id="shop-phone2-input"
                type="text"
                value={secondaryPhoneDisplay}
                onChange={(e) => setSecondaryPhoneDisplay(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="shop-wa-input" className="block text-sm font-semibold text-slate-900 mb-1">
              {isUr ? 'WhatsApp Link Digits (bina + ke)' : 'WhatsApp Digits (without +)'}
            </label>
            <input
              id="shop-wa-input"
              type="text"
              value={whatsappDigits}
              onChange={(e) => setWhatsappDigits(e.target.value)}
              placeholder="923255470026"
              className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
            />
          </div>

          <div>
            <label htmlFor="shop-address-input" className="block text-sm font-semibold text-slate-900 mb-1">
              {isUr ? 'Dukan ka Address' : 'Shop Address'}
            </label>
            <input
              id="shop-address-input"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
            />
          </div>

          <div>
            <label htmlFor="shop-hours-input" className="block text-sm font-semibold text-slate-900 mb-1">
              {isUr ? 'Dukan ke Auqaat (Timings)' : 'Opening Hours'}
            </label>
            <input
              id="shop-hours-input"
              type="text"
              value={hoursWeekday}
              onChange={(e) => setHoursWeekday(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isUr ? 'Card Defaults Par Wapas' : 'Reset to Card Defaults'}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                {isUr ? 'Band Karein' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {isUr ? 'Save Karein' : 'Save Details'}
              </button>
            </div>
          </div>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-200">
          <div className="flex items-center gap-2 mb-1">
            <ImageIcon className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
            <h3 className="font-display text-sm font-semibold text-slate-900">
              {isUr ? 'Workshop Photos (Google ke liye Download karein)' : 'Workshop Photos (Save for Google)'}
            </h3>
          </div>
          <p className="text-xs text-slate-600 mb-3">
            {isUr
              ? 'Neeche se dono photos download karein aur Google Profile ke Photos section mein upload karein.'
              : 'Download both workshop photos below and upload them to your Google Business Profile Photos tab.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GOOGLE_WORKSHOP_PHOTOS.map((photo) => (
              <div
                key={photo.filename}
                className="border border-slate-200 rounded-lg overflow-hidden bg-[#F8FAFC] flex flex-col"
              >
                <div className="aspect-video w-full bg-slate-200 overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.titleEn}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-2.5 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-800 truncate">
                    {isUr ? photo.titleUr : photo.titleEn}
                  </span>
                  <a
                    href={photo.src}
                    download={photo.filename}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-md shrink-0 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isUr ? 'Download' : 'Download'}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
