import { useMemo, useState } from 'react';
import { Check, MessageCircle, Wrench } from 'lucide-react';
import {
  buildWhatsAppUrl,
  ESTIMATOR_EQUIPMENT,
  SERVICE_GUIDE_ROWS,
  type Language,
} from '../data/shopData';

interface RepairEstimatorProps {
  language: Language;
  whatsappDigits: string;
  onApplyEstimate: (payload: {
    equipmentLabel: string;
    faultLabel: string;
    serviceMode: 'shop' | 'home';
    estimateSummary: string;
  }) => void;
}

export function RepairEstimator({
  language,
  whatsappDigits,
  onApplyEstimate,
}: RepairEstimatorProps) {
  const [selectedEquipId, setSelectedEquipId] = useState(ESTIMATOR_EQUIPMENT[0].id);
  const [selectedFaultId, setSelectedFaultId] = useState(ESTIMATOR_EQUIPMENT[0].faults[0].id);
  const [serviceMode, setServiceMode] = useState<'shop' | 'home'>('shop');
  const isUr = language === 'ur';

  const selectedEquipment = useMemo(
    () => ESTIMATOR_EQUIPMENT.find((e) => e.id === selectedEquipId) ?? ESTIMATOR_EQUIPMENT[0],
    [selectedEquipId],
  );

  const selectedFault = useMemo(
    () =>
      selectedEquipment.faults.find((f) => f.id === selectedFaultId) ??
      selectedEquipment.faults[0],
    [selectedEquipment, selectedFaultId],
  );

  const handleEquipChange = (newId: string) => {
    setSelectedEquipId(newId);
    const nextEquip = ESTIMATOR_EQUIPMENT.find((e) => e.id === newId);
    if (nextEquip && nextEquip.faults.length > 0) {
      setSelectedFaultId(nextEquip.faults[0].id);
    }
  };

  const waQuoteMessage = `Assalam-o-Alaikum Defence Repairing Center (Syed Amir Shah), I need repair service for ${
    selectedEquipment.label[language]
  } (${selectedFault.label[language]}). Mode: ${
    serviceMode === 'home' ? 'Home Visit (DHA Phase II)' : 'Shop Drop-Off'
  }.`;

  return (
    <section id="repair-guide" className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#B91C1C] mb-2">
            {isUr ? 'Fault aur Waqt ki Maloomat' : 'Fault Diagnostics & Turnaround Guide'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
            {isUr
              ? 'Apni machine ka fault chunein aur repair details dekhein'
              : 'Check repair scope & turnaround for any appliance'}
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            {isUr
              ? 'Tamam companies ke AC, Fridge, Dispenser, Geyser, Motor aur UPS ki mukammal checking.'
              : 'Every brand and model inspected cleanly at our DHA Phase II workshop or at your doorstep.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="block text-sm font-semibold text-slate-900 mb-2">
                  {isUr ? '1. Cheez ya Machine Chunein' : '1. Select Equipment Type'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ESTIMATOR_EQUIPMENT.map((item) => {
                    const active = item.id === selectedEquipId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleEquipChange(item.id)}
                        className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] ${
                          active
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                        }`}
                      >
                        {item.label[language]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="estimator-fault"
                  className="block text-sm font-semibold text-slate-900 mb-2"
                >
                  {isUr ? '2. Kya Kharabi Aa Rahi Hai?' : '2. Common Symptom or Fault'}
                </label>
                <select
                  id="estimator-fault"
                  value={selectedFault.id}
                  onChange={(e) => setSelectedFaultId(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B91C1C] focus:border-[#B91C1C]"
                >
                  {selectedEquipment.faults.map((fault) => (
                    <option key={fault.id} value={fault.id}>
                      {fault.label[language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-900 mb-2">
                  {isUr ? '3. Service ka Tareeqa' : '3. Service Mode'}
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
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
              <Check className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{selectedFault.partsNote[language]}</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0F172A] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between border border-slate-800">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <span className="text-xs font-medium tracking-wide text-red-400">
                  {isUr ? 'Repair ki Tafseel' : 'Bench Repair Summary'}
                </span>
                <Wrench className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>

              <div className="py-6 border-b border-slate-800">
                <p className="text-sm text-slate-300 mb-1">{selectedEquipment.label[language]}</p>
                <p className="text-xs text-slate-400 mb-4">{selectedFault.label[language]}</p>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight [text-wrap:balance]">
                  {selectedFault.turnaround[language]}
                </div>
                <p className="text-xs text-slate-400 mt-1.5">
                  {isUr
                    ? 'Aam taur par itne waqt mein kaam mukammal ho jata hai'
                    : 'Typical workshop turnaround after fault confirmation'}
                </p>
              </div>

              <dl className="py-6 space-y-3.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">{isUr ? 'Service Mode' : 'Service Option'}</dt>
                  <dd className="text-slate-100 font-medium">
                    {serviceMode === 'home'
                      ? 'Home Visit (DHA Phase II)'
                      : isUr
                        ? 'Dukan Counter'
                        : 'Workshop Counter'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">{isUr ? 'Brands' : 'Brands Supported'}</dt>
                  <dd className="text-slate-100 font-medium">
                    {isUr ? 'Tamam Companies' : 'All Major Companies'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">{isUr ? 'Kaam ka Mayar' : 'Guarantee'}</dt>
                  <dd className="font-mono text-red-400 tabular-nums">
                    {selectedFault.warranty[language]}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onApplyEstimate({
                    equipmentLabel:
                      selectedEquipment.id === 'ac-unit'
                        ? 'AC Repairing / Service / Installation'
                        : selectedEquipment.id === 'fridge-dispenser'
                          ? 'Fridge / Deep Freezer'
                          : selectedEquipment.id === 'motor-ups'
                            ? 'Motor Winding / Water Pump'
                            : selectedEquipment.id === 'washing-geyser'
                              ? 'Washing Machine'
                              : selectedEquipment.id === 'building-maintenance'
                                ? selectedFault.id === 'bm-elec-plumb'
                                  ? 'Building Maintenance — Electrical Work'
                                  : 'Building Maintenance — Masonry & Civil'
                                : 'Microwave Oven',
                    faultLabel: selectedFault.label[language],
                    serviceMode,
                    estimateSummary: `${selectedFault.turnaround[language]} · ${selectedFault.warranty[language]}`,
                  })
                }
                className="w-full py-3 px-4 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-red-500"
              >
                {isUr ? 'Is Fault ke Liye Slot Book Karein' : 'Book With These Details'}
              </button>

              <a
                href={buildWhatsAppUrl(whatsappDigits, waQuoteMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-emerald-700 hover:bg-emerald-600 text-white font-medium text-sm rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{isUr ? 'WhatsApp Par Maloomat Lein' : 'Ask Details on WhatsApp'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Standard Turnaround & Warranty Guide Table (Zero Prices) */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              {isUr ? 'Repair Waqt aur Kaam ki Tafseel' : 'Standard Turnaround & Service Guide'}
            </h3>
            <span className="text-xs text-slate-500">
              {isUr
                ? 'Tamam companies ke appliances par sahulat'
                : 'We deal in all companies · Tested before handover'}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-6">{isUr ? 'Kaam' : 'Service'}</th>
                  <th className="py-3.5 px-6">{isUr ? 'Shoba' : 'Division'}</th>
                  <th className="py-3.5 px-6">{isUr ? 'Andazan Waqt' : 'Turnaround'}</th>
                  <th className="py-3.5 px-6">{isUr ? 'Tasdeeq' : 'Coverage'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {SERVICE_GUIDE_ROWS.map((row) => (
                  <tr key={row.service.en} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-6 font-medium text-slate-900">
                      {row.service[language]}
                    </td>
                    <td className="py-3.5 px-6 text-slate-600 whitespace-nowrap">
                      {row.category[language]}
                    </td>
                    <td className="py-3.5 px-6 font-mono text-slate-700 tabular-nums whitespace-nowrap">
                      {row.turnaround[language]}
                    </td>
                    <td className="py-3.5 px-6 font-mono text-[#B91C1C] tabular-nums whitespace-nowrap">
                      {row.warranty[language]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
