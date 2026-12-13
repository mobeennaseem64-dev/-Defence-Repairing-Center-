import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Settings2,
  Trash2,
} from 'lucide-react';
import { buildWhatsAppUrl, type Language, type ShopProfile } from '../data/shopData';

export interface RepairTicket {
  id: string;
  customerName: string;
  phone: string;
  equipment: string;
  faultDetails: string;
  serviceMode: 'shop' | 'home';
  preferredSlot: string;
  estimateSummary?: string;
  createdAt: string;
}

interface BookingSectionProps {
  language: Language;
  shopProfile: ShopProfile;
  onOpenSettings: () => void;
  prefill?: {
    equipmentLabel: string;
    faultLabel: string;
    serviceMode: 'shop' | 'home';
    estimateSummary?: string;
  } | null;
}

const STORAGE_KEY = 'drc_repair_tickets_v1';

const EQUIPMENT_CHOICES = [
  'AC Repairing / Service / Installation',
  'Fridge / Deep Freezer',
  'Water Dispenser',
  'Motor Winding / Water Pump',
  'UPS / Inverter',
  'Washing Machine',
  'Geyser / Electric Heater',
  'Microwave Oven',
  'Electric Iron / Small Appliances',
  'Building Maintenance — Electrical Work',
  'Building Maintenance — Plumbing Work',
  'Building Maintenance — Carpentry Work',
  'Building Maintenance — Masonry & Civil',
  'Building Maintenance — Painting Work',
  'Building Maintenance — General & Civil',
];

const TIME_SLOTS = [
  'Morning · 9:30 AM – 12:30 PM',
  'Afternoon · 1:00 PM – 4:30 PM',
  'Evening · 5:00 PM – 8:30 PM',
];

export function BookingSection({
  language,
  shopProfile,
  onOpenSettings,
  prefill,
}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [equipment, setEquipment] = useState(EQUIPMENT_CHOICES[0]);
  const [faultDetails, setFaultDetails] = useState('');
  const [serviceMode, setServiceMode] = useState<'shop' | 'home'>('shop');
  const [preferredSlot, setPreferredSlot] = useState(TIME_SLOTS[0]);
  const [estimateSummary, setEstimateSummary] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; fault?: string }>({});
  const [latestTicket, setLatestTicket] = useState<RepairTicket | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [tickets, setTickets] = useState<RepairTicket[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RepairTicket[]) : [];
    } catch {
      return [];
    }
  });

  const isUr = language === 'ur';

  useEffect(() => {
    if (!prefill) return;
    if (EQUIPMENT_CHOICES.includes(prefill.equipmentLabel)) {
      setEquipment(prefill.equipmentLabel);
    }
    setFaultDetails(prefill.faultLabel);
    setServiceMode(prefill.serviceMode);
    setEstimateSummary(prefill.estimateSummary);
    setLatestTicket(null);
  }, [prefill]);

  const persistTickets = (next: RepairTicket[]) => {
    setTickets(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues gracefully
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; fault?: string } = {};

    if (customerName.trim().length < 2) {
      nextErrors.name = isUr
        ? 'Apna poora naam likhein (kam az kam 2 harf).'
        : 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = isUr
        ? 'Sahi 10 se 13 hindson ka mobile ya WhatsApp number likhein.'
        : 'Enter a valid 10–13 digit mobile or WhatsApp number.';
    }

    if (faultDetails.trim().length < 6) {
      nextErrors.fault = isUr
        ? 'Kharabi ya masla mukhtasar likhein.'
        : 'Describe the appliance fault or service needed briefly.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const ticketId = `DRC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket: RepairTicket = {
      id: ticketId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      equipment,
      faultDetails: faultDetails.trim(),
      serviceMode,
      preferredSlot,
      estimateSummary,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newTicket, ...tickets].slice(0, 5);
    persistTickets(updated);
    setLatestTicket(newTicket);
    setCustomerName('');
    setPhone('');
    setFaultDetails('');
    setEstimateSummary(undefined);
  };

  const formatTicketSummary = (ticket: RepairTicket) =>
    `${shopProfile.name} (${shopProfile.ownerName}) Ticket ${ticket.id} | ${
      ticket.customerName
    } (${ticket.phone}) | ${ticket.equipment} — ${ticket.faultDetails} | Mode: ${
      ticket.serviceMode === 'home' ? 'Home Visit' : 'Shop Drop-Off'
    } | Slot: ${ticket.preferredSlot}`;

  const handleCopyTicket = async (ticket: RepairTicket) => {
    try {
      await navigator.clipboard.writeText(formatTicketSummary(ticket));
      setCopiedId(ticket.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in sandbox fallback: keep silent
    }
  };

  const handleRemoveTicket = (id: string) => {
    const updated = tickets.filter((t) => t.id !== id);
    persistTickets(updated);
    if (latestTicket?.id === id) {
      setLatestTicket(null);
    }
  };

  const primaryTelHref = `tel:${shopProfile.phoneDisplay.replace(/\s+/g, '')}`;
  const secondaryTelHref = `tel:${shopProfile.secondaryPhoneDisplay.replace(/\s+/g, '')}`;

  return (
    <section id="booking" className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & Saved Tickets */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#B91C1C] mb-2">
                {isUr
                  ? 'Dukan Aayein ya Ghar Technician Bulayein'
                  : 'Schedule Workshop Visit or Home Service'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                {isUr ? 'Apni repair book karein' : 'Book your repair slot'}
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                {isUr
                  ? `${shopProfile.ownerName} se seedha rabta karein ya apna ticket darj karein — DHA Phase II mein usi din visit ki sahulat.`
                  : `Contact ${shopProfile.ownerName} directly or book a service slot for DHA Phase II, Islamabad and nearby sectors.`}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {shopProfile.ownerName}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isUr ? 'We Deals In All Companies' : 'We Deal In All Companies'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] hover:text-[#991B1B] px-2.5 py-1.5 bg-red-50 border border-red-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isUr ? 'Edit Info' : 'Edit Info'}</span>
                </button>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h4 className="text-xs font-semibold text-slate-900">
                    {isUr ? 'Dukan ka Pata' : 'Workshop Address'}
                  </h4>
                  <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                    {shopProfile.location}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-slate-900 mb-2">
                  {isUr ? 'Call aur WhatsApp Numbers' : 'Direct Phone & WhatsApp'}
                </h4>
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={primaryTelHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-[#B91C1C] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                      <span className="font-mono tabular-nums">{shopProfile.phoneDisplay}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        shopProfile.whatsappDigits,
                        `Assalam-o-Alaikum ${shopProfile.ownerName} (${shopProfile.name}), I need electrical/appliance repair assistance.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <a
                    href={secondaryTelHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#B91C1C] transition-colors w-fit"
                  >
                    <Phone className="w-4 h-4 text-slate-500" aria-hidden="true" />
                    <span className="font-mono tabular-nums">
                      {shopProfile.secondaryPhoneDisplay}
                    </span>
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs text-slate-600 font-mono tabular-nums">
                  {shopProfile.hoursWeekday}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                  {shopProfile.hoursSunday}
                </p>
              </div>
            </div>

            {tickets.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {isUr ? 'Aapki Save Shuda Bookings' : 'Your Saved Repair Tickets'}
                  </h3>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {tickets.length} saved
                  </span>
                </div>
                <ul className="space-y-3">
                  {tickets.map((ticket) => (
                    <li
                      key={ticket.id}
                      className="p-3.5 bg-[#F8FAFC] border border-slate-200 rounded-lg text-sm"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">
                          {ticket.id}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <a
                            href={buildWhatsAppUrl(
                              shopProfile.whatsappDigits,
                              formatTicketSummary(ticket),
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Send ticket ${ticket.id} on WhatsApp`}
                            className="p-1.5 text-emerald-700 hover:text-emerald-900 rounded"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopyTicket(ticket)}
                            aria-label={`Copy ticket ${ticket.id}`}
                            className="p-1.5 text-slate-500 hover:text-slate-900 rounded cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveTicket(ticket.id)}
                            aria-label={`Remove ticket ${ticket.id}`}
                            className="p-1.5 text-slate-500 hover:text-red-700 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <p className="font-medium text-slate-800">{ticket.equipment}</p>
                      <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                        {ticket.faultDetails}
                      </p>
                      <p className="text-xs text-slate-500 mt-1.5">
                        {ticket.serviceMode === 'home' ? 'Home Visit' : 'Shop Drop-Off'} ·{' '}
                        {ticket.preferredSlot}
                      </p>
                      {copiedId === ticket.id && (
                        <p className="text-xs font-medium text-[#B91C1C] mt-1">
                          {isUr ? 'Ticket copy ho gaya' : 'Ticket details copied'}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {latestTicket && (
              <div
                role="status"
                className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-950">
                      {isUr ? 'Booking Confirm Ho Gayi — Ticket ' : 'Booking Confirmed — Reference '}
                      <span className="font-mono tabular-nums">{latestTicket.id}</span>
                    </p>
                    <p className="text-xs text-emerald-800 mt-0.5">
                      {latestTicket.equipment} (
                      {latestTicket.serviceMode === 'home' ? 'Home Visit' : 'Shop Drop-Off'}) ·{' '}
                      {latestTicket.preferredSlot}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={buildWhatsAppUrl(
                      shopProfile.whatsappDigits,
                      formatTicketSummary(latestTicket),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isUr ? 'WhatsApp Bhejein' : 'Send on WhatsApp'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyTicket(latestTicket)}
                    className="px-3 py-1.5 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 rounded-md hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === latestTicket.id
                      ? 'Copied'
                      : isUr
                        ? 'Copy'
                        : 'Copy Ticket'}
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {estimateSummary && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-950 flex items-center justify-between gap-2">
                  <span>
                    {isUr ? 'Chuni gayi service: ' : 'Selected repair scope: '}
                    <strong className="font-mono">{estimateSummary}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setEstimateSummary(undefined)}
                    className="text-[#B91C1C] hover:text-[#991B1B] underline cursor-pointer shrink-0"
                  >
                    {isUr ? 'Hatayein' : 'Clear'}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="booking-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    {isUr ? 'Aapka Naam' : 'Your Name'}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={isUr ? 'Maslan: Bilal Ahmed' : 'e.g., Bilal Ahmed'}
                    className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] focus:border-[#B91C1C]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    {isUr ? 'Phone / WhatsApp Number' : 'Phone / WhatsApp Number'}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 0325 5470026"
                    className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 font-mono placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] focus:border-[#B91C1C]"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="booking-equipment" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    {isUr ? 'Cheez / Service Chunein' : 'Appliance / Service Type'}
                  </label>
                  <select
                    id="booking-equipment"
                    value={equipment}
                    onChange={(e) => setEquipment(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] focus:border-[#B91C1C]"
                  >
                    {EQUIPMENT_CHOICES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-slot" className="block text-sm font-semibold text-slate-900 mb-1.5">
                    {isUr ? 'Pasandeeda Waqt' : 'Preferred Time Slot'}
                  </label>
                  <select
                    id="booking-slot"
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] focus:border-[#B91C1C]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-900 mb-1.5">
                  {isUr ? 'Service ka Tareeqa' : 'Service Mode'}
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setServiceMode('shop')}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      serviceMode === 'shop'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isUr ? 'Dukan Par Layein' : 'Drop Off at Shop'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setServiceMode('home')}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      serviceMode === 'home'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isUr ? 'Ghar Par Bulayein' : 'Home Technician Visit'}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="booking-fault" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  {isUr ? 'Kharabi ki Tafseel aur Ghar ka Pata' : 'Fault Description & Address (if Home Visit)'}
                </label>
                <textarea
                  id="booking-fault"
                  rows={3}
                  value={faultDetails}
                  onChange={(e) => setFaultDetails(e.target.value)}
                  placeholder={
                    isUr
                      ? 'Maslan: Split AC cooling kam de raha hai; Sector H, DHA Phase II.'
                      : 'Example: Inverter AC giving E1 error; Sector H, DHA Phase II.'
                  }
                  className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] focus:border-[#B91C1C]"
                />
                {errors.fault && (
                  <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fault}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  {isUr
                    ? 'Pehle checking hogi phir kaam shuru kiya jayega.'
                    : 'Direct confirmation with Syed Amir Shah at DHA Phase II workshop.'}
                </p>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B91C1C]"
                >
                  {isUr ? 'Slot Confirm Karein' : 'Confirm Repair Slot'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
