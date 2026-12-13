import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  REPAIR_SERVICES,
  type Language,
  type RepairService,
  type ServiceCategory,
} from '../data/shopData';
import { ResilientImage } from './ResilientImage';
import { ServiceSchematic } from './ServiceSchematic';

interface ServicesSectionProps {
  language: Language;
  onSelectService: (service: RepairService) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: Record<Language, string> }[] = [
  { id: 'all', label: { en: 'All Services', ur: 'Tamam Kaam' } },
  { id: 'ac', label: { en: 'AC & Cooling', ur: 'AC aur Fridge' } },
  { id: 'power', label: { en: 'Motors, UPS & Heating', ur: 'Motors, UPS aur Geyser' } },
  { id: 'appliances', label: { en: 'Home Appliances', ur: 'Gharelu Appliances' } },
  { id: 'maintenance', label: { en: 'Building Maintenance', ur: 'Building Maintenance' } },
];

export function ServicesSection({ language, onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const isUr = language === 'ur';

  const visibleServices =
    activeCategory === 'all'
      ? REPAIR_SERVICES
      : REPAIR_SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="py-16 sm:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#B91C1C] mb-2">
              {isUr ? 'We Deal In All Companies · DHA Phase II' : 'We Deal In All Companies · DHA Phase II'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
              {isUr
                ? 'AC se lekar Motor Winding aur UPS tak — har appliance ka mukammal kaam'
                : 'Complete AC, cooling, motor winding & home appliance repair'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter repair services by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label[language]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service, index) => {
            const isWideFeatured = activeCategory === 'all' && index === 0;

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 transition-colors hover:border-slate-300 ${
                  isWideFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  {service.image ? (
                    <div
                      className={`overflow-hidden rounded-lg border border-slate-200 mb-5 bg-slate-100 ${
                        isWideFeatured ? 'h-56 sm:h-64' : 'h-44'
                      }`}
                    >
                      <ResilientImage
                        src={service.image.src}
                        alt={service.image.alt}
                        fallbackTitle={service.title[language]}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : service.schematicType ? (
                    <div className="mb-5">
                      <ServiceSchematic type={service.schematicType} />
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
                    <span>{service.categoryLabel[language]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.turnaround[language]}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-slate-900 tracking-tight mb-2.5 [text-wrap:balance]">
                    {service.number}. {service.title[language]}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.summary[language]}
                  </p>

                  <ul className="space-y-1.5 text-sm text-slate-700 mb-6 border-t border-slate-200/80 pt-4">
                    {service.faultsSolved[language].map((fault) => (
                      <li key={fault} className="flex items-start gap-2">
                        <span className="text-[#B91C1C] font-mono text-xs mt-1" aria-hidden="true">
                          —
                        </span>
                        <span>{fault}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200">
                  <span className="text-xs font-medium text-slate-600">
                    {service.warranty[language]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B91C1C] hover:text-[#991B1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] rounded px-1 py-0.5"
                  >
                    <span>{isUr ? 'Book Karein' : 'Book This Repair'}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
