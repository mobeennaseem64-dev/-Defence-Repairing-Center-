import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl, type Language, type ShopProfile } from '../data/shopData';

interface WhatsAppWidgetProps {
  language: Language;
  shopProfile: ShopProfile;
}

const QUICK_TOPICS: { id: string; en: string; ur: string; text: string }[] = [
  {
    id: 'ac',
    en: 'AC Repair / Service / Install',
    ur: 'AC Repair / Service / Install',
    text: 'I need AC repairing / service / installation in DHA Phase II.',
  },
  {
    id: 'appliances',
    en: 'Fridge / Motor / UPS / Washer',
    ur: 'Fridge / Motor / UPS / Washer',
    text: 'I need appliance or motor/UPS repair assistance.',
  },
  {
    id: 'building',
    en: 'Building Maintenance (Plumber / Civil)',
    ur: 'Building Maintenance (Plumber / Mistri / Civil)',
    text: 'I need Building Maintenance (Electrical / Plumbing / Civil) visit.',
  },
];

export function WhatsAppWidget({ language, shopProfile }: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0].text);
  const [customNote, setCustomNote] = useState('');

  const isUr = language === 'ur';

  const finalMessage = `Assalam-o-Alaikum ${shopProfile.ownerName} (${shopProfile.name}), ${
    customNote.trim() ? customNote.trim() : selectedTopic
  }`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp Quick Chat"
          className="w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden"
        >
          <div className="bg-[#0F172A] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">{shopProfile.name}</p>
              <p className="text-xs text-slate-300 mt-0.5">
                {shopProfile.ownerName} · {shopProfile.phoneDisplay}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp popup"
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 space-y-3.5 bg-[#F8FAFC]">
            <p className="text-xs text-slate-600 leading-relaxed">
              {isUr
                ? 'Kaam chunein ya apna paigham likh kar seedha WhatsApp par bhejein:'
                : 'Pick a service or type your fault below to message us directly on WhatsApp:'}
            </p>

            <div className="space-y-1.5">
              {QUICK_TOPICS.map((topic) => {
                const active = selectedTopic === topic.text && !customNote.trim();
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      setCustomNote('');
                      setSelectedTopic(topic.text);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {isUr ? topic.ur : topic.en}
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="wa-popup-note" className="sr-only">
                {isUr ? 'Apna paigham likhein' : 'Type your message'}
              </label>
              <textarea
                id="wa-popup-note"
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder={
                  isUr
                    ? 'Ya apna masla aur sector likhein...'
                    : 'Or write your fault & DHA sector...'
                }
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700"
              />
            </div>

            <a
              href={buildWhatsAppUrl(shopProfile.whatsappDigits, finalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isUr ? 'WhatsApp Par Bhejein' : 'Start WhatsApp Chat'}</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Open WhatsApp chat popup"
        className="h-12 px-4 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg shadow-lg border border-emerald-800 inline-flex items-center gap-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-700"
      >
        {isOpen ? (
          <X className="w-4 h-4" aria-hidden="true" />
        ) : (
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
        )}
        <span>{isUr ? 'WhatsApp' : 'WhatsApp'}</span>
      </button>
    </div>
  );
}
