export type Language = 'en' | 'ur';

export type ServiceCategory = 'all' | 'ac' | 'appliances' | 'power' | 'maintenance';

export interface ShopProfile {
  name: string;
  ownerName: string;
  location: string;
  cityRegion: string;
  phoneDisplay: string;
  secondaryPhoneDisplay: string;
  whatsappDigits: string;
  hoursWeekday: string;
  hoursSunday: string;
}

export interface RepairService {
  id: string;
  number: string;
  title: Record<Language, string>;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  turnaround: Record<Language, string>;
  warranty: Record<Language, string>;
  summary: Record<Language, string>;
  faultsSolved: Record<Language, string[]>;
  image?: {
    src: string;
    alt: string;
  };
  schematicType?: 'switchgear' | 'fan-winding' | 'generator';
}

export interface EstimatorOption {
  id: string;
  label: Record<Language, string>;
  category: Exclude<ServiceCategory, 'all'>;
  faults: {
    id: string;
    label: Record<Language, string>;
    turnaround: Record<Language, string>;
    warranty: Record<Language, string>;
    partsNote: Record<Language, string>;
  }[];
}

export interface ServiceGuideRow {
  service: Record<Language, string>;
  category: Record<Language, string>;
  turnaround: Record<Language, string>;
  warranty: Record<Language, string>;
}

export const DEFAULT_SHOP_PROFILE: ShopProfile = {
  name: 'Defence Repairing Center',
  ownerName: 'Syed Amir Shah',
  location:
    'Shop # Lg1, Street # 19-A, Plaza # 35, Sector J, Near Zarkon Hardware Store, DHA Phase II, Islamabad',
  cityRegion: 'DHA Phase II, Islamabad',
  phoneDisplay: '+92 325 5470026',
  secondaryPhoneDisplay: '+92 348 9464838',
  whatsappDigits: '923255470026',
  hoursWeekday: 'Mon – Sat · 9:00 AM – 9:00 PM',
  hoursSunday: 'Sun · Urgent Faults & Callout',
};

export function buildWhatsAppUrl(whatsappDigits: string, message: string): string {
  const cleanDigits = whatsappDigits.replace(/\D/g, '') || DEFAULT_SHOP_PROFILE.whatsappDigits;
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export const CARD_SERVICES_LIST: { name: string; ur: string; bookingValue: string }[] = [
  { name: 'AC Repairing', ur: 'AC Repairing', bookingValue: 'AC Repairing / Service / Installation' },
  { name: 'AC Service', ur: 'AC Master Service', bookingValue: 'AC Repairing / Service / Installation' },
  { name: 'AC Installation', ur: 'AC Installation', bookingValue: 'AC Repairing / Service / Installation' },
  { name: 'Micro Oven', ur: 'Microwave Oven', bookingValue: 'Microwave Oven' },
  { name: 'Geyser', ur: 'Electric / Instant Geyser', bookingValue: 'Geyser / Electric Heater' },
  { name: 'Electric Iron', ur: 'Electric Iron (Istari)', bookingValue: 'Electric Iron / Small Appliances' },
  { name: 'Water Dispenser', ur: 'Water Dispenser', bookingValue: 'Water Dispenser' },
  { name: 'Fridge', ur: 'Fridge & Deep Freezer', bookingValue: 'Fridge / Deep Freezer' },
  { name: 'Motor Winding', ur: 'Motor & Pump Winding', bookingValue: 'Motor Winding / Water Pump' },
  { name: 'UPS', ur: 'UPS & Inverter Repair', bookingValue: 'UPS / Inverter' },
  { name: 'Electric Heater', ur: 'Electric Heater', bookingValue: 'Geyser / Electric Heater' },
  { name: 'Washing Machine', ur: 'Washing Machine', bookingValue: 'Washing Machine' },
];

export const BUILDING_MAINTENANCE_SERVICES: {
  number: string;
  titleEn: string;
  titleUr: string;
  bookingValue: string;
}[] = [
  {
    number: '01',
    titleEn: 'Electrical Work',
    titleUr: 'Electrician & Wiring',
    bookingValue: 'Building Maintenance — Electrical Work',
  },
  {
    number: '02',
    titleEn: 'Civil Maintenance',
    titleUr: 'Civil Maintenance',
    bookingValue: 'Building Maintenance — Masonry & Civil',
  },
  {
    number: '03',
    titleEn: 'Plumbing Work',
    titleUr: 'Plumber & Sanitary',
    bookingValue: 'Building Maintenance — Plumbing Work',
  },
  {
    number: '04',
    titleEn: 'Carpentry Work',
    titleUr: 'Carpenter & Woodwork',
    bookingValue: 'Building Maintenance — Carpentry Work',
  },
  {
    number: '05',
    titleEn: 'Masonry Work',
    titleUr: 'Mistri & Brickwork',
    bookingValue: 'Building Maintenance — Masonry & Civil',
  },
  {
    number: '06',
    titleEn: 'Painting Work',
    titleUr: 'Painter & Finishing',
    bookingValue: 'Building Maintenance — Painting Work',
  },
  {
    number: '07',
    titleEn: 'AC & HVAC Maintenance',
    titleUr: 'AC & HVAC Maintenance',
    bookingValue: 'AC Repairing / Service / Installation',
  },
  {
    number: '08',
    titleEn: 'General Repairing',
    titleUr: 'General Repairing',
    bookingValue: 'Building Maintenance — General & Civil',
  },
];

export const HERO_METRICS: { value: string; label: Record<Language, string> }[] = [
  {
    value: '12+',
    label: { en: 'Core Appliance & AC Services', ur: 'Appliance aur AC Services' },
  },
  {
    value: 'All Brands',
    label: { en: 'We Deal In All Companies', ur: 'Tamam Companies ka Kaam' },
  },
  {
    value: 'Same-Day',
    label: { en: 'DHA Phase II Home Visit', ur: 'DHA Phase II Home Visit' },
  },
  {
    value: 'Genuine',
    label: { en: 'Copper Winding & OEM Parts', ur: 'Khalis Copper aur Asli Parts' },
  },
];

export const REPAIR_SERVICES: RepairService[] = [
  {
    id: 'ac-services',
    number: '01',
    title: {
      en: 'AC Repairing, Master Service & Installation',
      ur: 'AC Repairing, Master Service aur Installation',
    },
    category: 'ac',
    categoryLabel: { en: 'AC & Cooling', ur: 'AC aur Cooling' },
    turnaround: { en: 'Same-Day DHA Visit', ur: 'Usi Din Home Visit' },
    warranty: { en: 'Service Warranty', ur: 'Kaam ki Warranty' },
    summary: {
      en: 'Complete split & inverter AC installation, pressure jet master servicing, gas refilling, leak tracing, and outdoor/indoor PCB circuit repair across all brands.',
      ur: 'Har company ke split aur inverter AC ki installation, pressure master service, gas charging, leakage trace aur PCB card repairing.',
    },
    faultsSolved: {
      en: [
        'Low cooling, ice buildup & refrigerant gas refilling',
        'Indoor/outdoor inverter PCB error codes & sensor faults',
        'Full split AC uninstallation, shifting & piping setup',
      ],
      ur: [
        'Cooling kam hona, baraf jamna aur gas refilling',
        'Inverter AC ke PCB card aur error codes ki marammat',
        'Split AC ki nayi installation aur shifting',
      ],
    },
    image: {
      src: '/src/assets/images/service_pcb_diagnostics_1797156029928.jpg',
      alt: 'Inverter AC circuit board undergoing precision electronics diagnostics at Defence Repairing Center',
    },
  },
  {
    id: 'motor-winding-ups',
    number: '02',
    title: {
      en: 'Motor Winding & UPS Repairing',
      ur: 'Motor Winding aur UPS Repairing',
    },
    category: 'power',
    categoryLabel: { en: 'Motors & Power', ur: 'Motors aur UPS' },
    turnaround: { en: 'Same-Day / 24 Hr', ur: 'Usi Din / 24 Ghante' },
    warranty: { en: 'Copper Winding Guarantee', ur: 'Copper Winding Guarantee' },
    summary: {
      en: 'Pure enameled copper stator rewinding for water pumps and electric motors, alongside MOSFET, relay, and charging circuit repairs for UPS units.',
      ur: 'Paani ki motor aur pumps ki khalis copper winding, bearings aur seal ki tabdeeli, aur UPS ke circuit, relay aur charging faults ka hal.',
    },
    faultsSolved: {
      en: [
        'Burnt motor coils rewound with pure copper wire',
        'UPS overload fault, relay chattering & dead charging',
        'Noisy pump bearings, jammed shaft & water seal leaks',
      ],
      ur: [
        'Jali hui motor ki pure copper wire se rewinding',
        'UPS overload beep, relay aur battery charging fault',
        'Pump ke bearings, shaft aur paani ki seal tabdeel karna',
      ],
    },
    image: {
      src: '/src/assets/images/service_motor_rewinding_1797156030203.jpg',
      alt: 'Freshly wound enameled copper wire coils inside an electric motor stator on repair bench',
    },
  },
  {
    id: 'fridge-dispenser',
    number: '03',
    title: {
      en: 'Fridge, Deep Freezer & Water Dispenser',
      ur: 'Fridge, Deep Freezer aur Water Dispenser',
    },
    category: 'ac',
    categoryLabel: { en: 'AC & Cooling', ur: 'Cooling Appliances' },
    turnaround: { en: 'Same-Day Bench / Visit', ur: 'Usi Din Checking' },
    warranty: { en: 'Parts & Work Warranty', ur: 'Parts aur Kaam Warranty' },
    summary: {
      en: 'Compressor relay & overload replacement, thermostat tuning, cooling coil repair, and hot/cold water dispenser tank & Peltier/compressor servicing.',
      ur: 'Fridge aur deep freezer ka thermostat, relay, gas aur cooling checkup; water dispenser ke garam aur thande dono system ki repairing.',
    },
    faultsSolved: {
      en: [
        'Fridge compressor humming or freezer not cooling',
        'Water dispenser hot tap or cold tank failure',
        'Damaged door gasket, thermostat & fan motor faults',
      ],
      ur: [
        'Fridge compressor trip hona ya cooling band hona',
        'Water dispenser ka thanda ya garam paani band hona',
        'Thermostat, relay aur cooling fan ki tabdeeli',
      ],
    },
    image: {
      src: '/src/assets/images/hero_repair_workbench_1797156030612.jpg',
      alt: 'Digital multimeter testing and precision component workbench at Defence Repairing Center',
    },
  },
  {
    id: 'building-civil-trades',
    number: '04',
    title: {
      en: 'Carpentry, Masonry, Painting & Civil Maintenance',
      ur: 'Carpenter, Mistri, Painter aur Civil Maintenance',
    },
    category: 'maintenance',
    categoryLabel: { en: 'Building Maintenance', ur: 'Building Maintenance' },
    turnaround: { en: 'Scheduled Site Team', ur: 'Site Visit par Kaam' },
    warranty: { en: 'Clean Finish', ur: 'Safai aur Mazboot Kaam' },
    summary: {
      en: 'Skilled trades for doors, locks & woodwork, brickwork & plastering, interior/exterior painting, general repairing, and full civil maintenance.',
      ur: 'Darwazon aur lakri ka kaam (Carpenter), chunaai aur plaster (Mistri), ghar ki rangai (Painter) aur har tarah ki general aur civil maintenance.',
    },
    faultsSolved: {
      en: [
        'Carpentry Work & Painting Work',
        'Masonry Work & Civil Maintenance',
        'General Repairing for homes, plazas & offices',
      ],
      ur: [
        'Carpenter (Carpentry) aur Painter (Painting) ka mukammal kaam',
        'Mistri (Masonry) aur Civil Maintenance ki marammat',
        'Ghar, office aur plaza ki General Repairing',
      ],
    },
    image: {
      src: '/src/assets/images/service_civil_maintenance_1797194990403.jpg',
      alt: 'Skilled technician fitting solid wood door carpentry hinges alongside plastered wall and painting tools',
    },
  },
  {
    id: 'washing-machine',
    number: '05',
    title: {
      en: 'Automatic & Semi-Automatic Washing Machine',
      ur: 'Washing Machine (Automatic aur Spinner)',
    },
    category: 'appliances',
    categoryLabel: { en: 'Home Appliances', ur: 'Gharelu Appliances' },
    turnaround: { en: '2–5 Hr Turnaround', ur: '2–5 Ghante Mein Tayyar' },
    warranty: { en: 'Service Warranty', ur: 'Kaam ki Warranty' },
    summary: {
      en: 'Wash & spin motor rewinding, gearbox/clutch repair, drain pump clearing, belt replacement, and front/top-load automatic PCB troubleshooting.',
      ur: 'Washing machine aur dryer ki motor, gearbox, belt, drain pump, aur automatic machine ke circuit board ki mukammal marammat.',
    },
    faultsSolved: {
      en: [
        'Spinner not rotating or weak wash tub agitation',
        'Water draining failure, inlet valve & seal leaks',
        'Automatic machine digital error codes & board faults',
      ],
      ur: [
        'Dryer/spinner ka na chalna ya zor kam lagana',
        'Paani drain na hona ya neeche se leakage',
        'Automatic washing machine ka digital card fault',
      ],
    },
    image: {
      src: '/src/assets/images/service_washing_machine_1797194989665.jpg',
      alt: 'Technician servicing an automatic washing machine drum, drive motor, and belt assembly at Defence Repairing Center',
    },
  },
  {
    id: 'geyser-heater',
    number: '06',
    title: {
      en: 'Electric Geyser & Electric Heater Repair',
      ur: 'Electric Geyser aur Electric Heater Repair',
    },
    category: 'power',
    categoryLabel: { en: 'Heating & Power', ur: 'Heating aur Power' },
    turnaround: { en: 'Same-Day Service', ur: 'Usi Din Service' },
    warranty: { en: 'Element & Safety Check', ur: 'Safety aur Element Test' },
    summary: {
      en: 'Heating element replacement, dual thermostat calibration, thermal cut-out safety checks, and quartz/coil electric room heater restoration.',
      ur: 'Electric geyser ke heating element, thermostat aur safety cutoff ki tabdeeli; har tarah ke electric room heaters ki repairing.',
    },
    faultsSolved: {
      en: [
        'Geyser tripping main breaker or not heating water',
        'Faulty thermostat causing overheating',
        'Electric heater burnt coil, switch & cord faults',
      ],
      ur: [
        'Geyser chalane par breaker trip hona ya paani garam na hona',
        'Thermostat kharab hone se paani zyada garam hona',
        'Electric heater ki rod, switch aur taar ki tabdeeli',
      ],
    },
    image: {
      src: '/src/assets/images/service_geyser_heater_1797194989512.jpg',
      alt: 'Copper electric geyser heating element and thermostat undergoing clamp-meter diagnostics on workbench',
    },
  },
  {
    id: 'oven-iron',
    number: '07',
    title: {
      en: 'Micro Oven & Electric Iron Repair',
      ur: 'Micro Oven aur Electric Iron (Istari) Repair',
    },
    category: 'appliances',
    categoryLabel: { en: 'Home Appliances', ur: 'Gharelu Appliances' },
    turnaround: { en: '1–3 Hr Bench Service', ur: '1–3 Ghante Mein Tayyar' },
    warranty: { en: 'Bench Tested', ur: 'Test ke Baad Waapsi' },
    summary: {
      en: 'Microwave magnetron, HV diode, capacitor, and touchpad restoration along with thermostat, element, and cord repairs for all steam & dry irons.',
      ur: 'Microwave oven ka magnetron, high-voltage diode, touch pad aur istari ke thermostat, coil aur taar ki fori repairing.',
    },
    faultsSolved: {
      en: [
        'Microwave runs and lights up but does not heat',
        'Internal sparking, mica plate & fuse faults',
        'Electric iron not heating or cord short-circuit',
      ],
      ur: [
        'Micro oven chalta hai par khana garam nahi karta',
        'Andar chingari aana ya high-voltage fuse udna',
        'Istari garam na hona ya thermostat ki kharabi',
      ],
    },
    image: {
      src: '/src/assets/images/service_microwave_iron_1797194990234.jpg',
      alt: 'Microwave oven magnetron and capacitor alongside an electric steam iron being tested with multimeter probes',
    },
  },
  {
    id: 'building-electrical-plumbing',
    number: '08',
    title: {
      en: 'Building Electrical & Plumbing Maintenance',
      ur: 'Electrician aur Plumber — Building Electrical & Plumbing',
    },
    category: 'maintenance',
    categoryLabel: { en: 'Building Maintenance', ur: 'Building Maintenance' },
    turnaround: { en: 'Same-Day Site Visit', ur: 'Usi Din Home Visit' },
    warranty: { en: 'Workmanship Guarantee', ur: 'Kaam ki Tasdeeq' },
    summary: {
      en: 'Complete residential and commercial electrical wiring, DB panel troubleshooting, sanitary fitting, pipe leakage repair, water tank lines, and pump plumbing.',
      ur: 'Ghar aur building ki mukammal bijli wiring, DB board, nal aur pipe leakage, bathroom fitting aur water tank plumbing ka kaam.',
    },
    faultsSolved: {
      en: [
        'Electrical Work — wiring, breakers & fault trace',
        'Plumbing Work — pipe leaks, taps & sanitary fitting',
        'AC & HVAC Maintenance — seasonal upkeep & ductwork',
      ],
      ur: [
        'Electrician (Electrical Work) — wiring, breakers aur fault trace',
        'Plumber (Plumbing Work) — pipe leakage, motor aur sanitary fitting',
        'AC & HVAC Maintenance — complete building cooling checkup',
      ],
    },
    image: {
      src: '/src/assets/images/service_electrical_plumbing_1797194989395.jpg',
      alt: 'Technician servicing residential electrical breaker distribution panel and copper plumbing valves',
    },
  },
];

export const ESTIMATOR_EQUIPMENT: EstimatorOption[] = [
  {
    id: 'ac-unit',
    label: { en: 'AC Repairing / Service / Installation', ur: 'AC Repairing / Service / Installation' },
    category: 'ac',
    faults: [
      {
        id: 'ac-cooling',
        label: {
          en: 'Low cooling / gas leak check & refill',
          ur: 'Cooling kam hai / gas check aur refilling',
        },
        turnaround: { en: '2–3 Hours', ur: '2–3 Ghante' },
        warranty: { en: 'Service Warranty', ur: 'Service Warranty' },
        partsNote: {
          en: 'Includes pressure leak test, flare check & vacuuming',
          ur: 'Pressure leak test aur vacuuming shamil hai',
        },
      },
      {
        id: 'ac-service-install',
        label: {
          en: 'Master jet service or new AC installation',
          ur: 'Master pressure service ya nayi AC installation',
        },
        turnaround: { en: '2–4 Hours', ur: '2–4 Ghante' },
        warranty: { en: 'Workmanship Warranty', ur: 'Kaam ki Warranty' },
        partsNote: {
          en: 'Indoor/outdoor coil wash, drain flush & leveling',
          ur: 'Indoor/outdoor coil wash aur drain line saaf karna',
        },
      },
      {
        id: 'ac-pcb',
        label: {
          en: 'Inverter PCB error code / outdoor not starting',
          ur: 'Inverter PCB error code / outdoor band hai',
        },
        turnaround: { en: '4–6 Hours', ur: '4–6 Ghante' },
        warranty: { en: 'Component Warranty', ur: 'Parts Warranty' },
        partsNote: {
          en: 'Component-level PCB repair with load testing',
          ur: 'Card ki mukammal checking aur load testing',
        },
      },
    ],
  },
  {
    id: 'fridge-dispenser',
    label: { en: 'Fridge & Water Dispenser', ur: 'Fridge aur Water Dispenser' },
    category: 'ac',
    faults: [
      {
        id: 'fridge-no-cool',
        label: {
          en: 'Not cooling / compressor relay or thermostat fault',
          ur: 'Cooling nahi ho rahi / relay ya thermostat fault',
        },
        turnaround: { en: '3–5 Hours', ur: '3–5 Ghante' },
        warranty: { en: 'Parts Warranty', ur: 'Parts Warranty' },
        partsNote: {
          en: 'Compressor amp test, relay & thermostat calibration',
          ur: 'Compressor ampere test aur thermostat setting',
        },
      },
      {
        id: 'dispenser-fault',
        label: {
          en: 'Water dispenser hot/cold tap not working',
          ur: 'Water dispenser ka garam ya thanda paani band hai',
        },
        turnaround: { en: '2–4 Hours', ur: '2–4 Ghante' },
        warranty: { en: 'Service Warranty', ur: 'Service Warranty' },
        partsNote: {
          en: 'Heating tank thermostat, cooling unit & tap seal check',
          ur: 'Heating element, thermostat aur cooling system check',
        },
      },
    ],
  },
  {
    id: 'motor-ups',
    label: { en: 'Motor Winding & UPS', ur: 'Motor Winding aur UPS' },
    category: 'power',
    faults: [
      {
        id: 'motor-rewind',
        label: {
          en: 'Burnt motor coil — pure copper rewinding',
          ur: 'Motor jali hui hai — pure copper rewinding',
        },
        turnaround: { en: 'Same Day / 24 Hr', ur: 'Usi Din / 24 Ghante' },
        warranty: { en: 'Copper Guarantee', ur: 'Copper Guarantee' },
        partsNote: {
          en: 'Pure enameled copper wire, varnish & bearing check',
          ur: 'Khalis copper taar, varnish aur bearings ki checking',
        },
      },
      {
        id: 'ups-fault',
        label: {
          en: 'UPS not charging / overload beep / relay fault',
          ur: 'UPS charge nahi kar raha / overload beep ya relay fault',
        },
        turnaround: { en: '3–5 Hours', ur: '3–5 Ghante' },
        warranty: { en: 'Service Warranty', ur: 'Service Warranty' },
        partsNote: {
          en: 'MOSFET stage, relay & battery charging calibration',
          ur: 'MOSFET, relay aur battery charging ki setting',
        },
      },
    ],
  },
  {
    id: 'washing-geyser',
    label: { en: 'Washing Machine, Geyser & Heater', ur: 'Washing Machine, Geyser aur Heater' },
    category: 'appliances',
    faults: [
      {
        id: 'washer-fault',
        label: {
          en: 'Washing machine / spinner not spinning or leaking',
          ur: 'Washing machine / dryer nahi chal raha ya leak hai',
        },
        turnaround: { en: '2–5 Hours', ur: '2–5 Ghante' },
        warranty: { en: 'Service Warranty', ur: 'Service Warranty' },
        partsNote: {
          en: 'Motor, capacitor, belt, gearbox & drain seal inspection',
          ur: 'Motor, capacitor, belt aur seal ki mukammal checking',
        },
      },
      {
        id: 'geyser-heater',
        label: {
          en: 'Electric geyser or heater not heating / tripping',
          ur: 'Electric geyser ya heater garam nahi kar raha / trip karta hai',
        },
        turnaround: { en: '2–3 Hours', ur: '2–3 Ghante' },
        warranty: { en: 'Safety Tested', ur: 'Safety Tested' },
        partsNote: {
          en: 'Element continuity, thermostat & earth leakage test',
          ur: 'Element, thermostat aur short-circuit safety test',
        },
      },
    ],
  },
  {
    id: 'oven-iron',
    label: { en: 'Micro Oven & Electric Iron', ur: 'Micro Oven aur Electric Iron' },
    category: 'appliances',
    faults: [
      {
        id: 'oven-no-heat',
        label: {
          en: 'Micro oven running but not heating / sparking',
          ur: 'Micro oven chalta hai par garam nahi karta / spark',
        },
        turnaround: { en: '2–3 Hours', ur: '2–3 Ghante' },
        warranty: { en: 'Bench Tested', ur: 'Bench Tested' },
        partsNote: {
          en: 'Magnetron, HV diode, capacitor & mica sheet check',
          ur: 'Magnetron, HV diode, capacitor aur fuse checking',
        },
      },
      {
        id: 'iron-fault',
        label: {
          en: 'Electric iron dead, tripping or thermostat stuck',
          ur: 'Istari garam nahi hoti ya wire/thermostat kharab',
        },
        turnaround: { en: '1–2 Hours', ur: '1–2 Ghante' },
        warranty: { en: 'Bench Tested', ur: 'Bench Tested' },
        partsNote: {
          en: 'Thermostat cleaning/replacement & heavy-duty cord fit',
          ur: 'Thermostat setting aur nayi heavy-duty taar lagana',
        },
      },
    ],
  },
  {
    id: 'building-maintenance',
    label: {
      en: 'Building Maintenance (Plumber / Carpenter / Civil)',
      ur: 'Building Maintenance (Electrician / Plumber / Mistri / Painter)',
    },
    category: 'maintenance',
    faults: [
      {
        id: 'bm-elec-plumb',
        label: {
          en: 'Electrical work or Plumbing / pipe leak repair',
          ur: 'Electrical Work (Electrician) ya Plumbing Work (Plumber)',
        },
        turnaround: { en: 'Same-Day Site Visit', ur: 'Usi Din Visit' },
        warranty: { en: 'Workmanship Checked', ur: 'Tasalli-bakhsh Kaam' },
        partsNote: {
          en: 'Qualified electrician & plumber visit in DHA Phase II',
          ur: 'DHA Phase II mein tajurbakar electrician aur plumber ki sahulat',
        },
      },
      {
        id: 'bm-carpenter-paint',
        label: {
          en: 'Carpentry, Painting, Masonry or Civil Maintenance',
          ur: 'Carpentry, Painting, Masonry (Mistri) ya Civil Maintenance',
        },
        turnaround: { en: 'Scheduled Site Inspection', ur: 'Site Inspection ke Baad' },
        warranty: { en: 'Clean Site Finish', ur: 'Safai ke Sath Kaam' },
        partsNote: {
          en: 'Doors, locks, plaster, waterproofing, painting & general repair',
          ur: 'Lakri, plaster, rang-roghan, seepage aur general repairing',
        },
      },
    ],
  },
];

export const SERVICE_GUIDE_ROWS: ServiceGuideRow[] = [
  {
    service: {
      en: 'AC Repairing, Service & Installation (All Companies)',
      ur: 'AC Repairing, Service aur Installation (Tamam Companies)',
    },
    category: { en: 'AC & Cooling', ur: 'AC aur Cooling' },
    turnaround: { en: 'Same-Day Visit', ur: 'Usi Din Visit' },
    warranty: { en: 'Service Warranty', ur: 'Kaam Warranty' },
  },
  {
    service: {
      en: 'Fridge, Deep Freezer & Water Dispenser Repair',
      ur: 'Fridge, Deep Freezer aur Water Dispenser Repair',
    },
    category: { en: 'AC & Cooling', ur: 'Cooling Appliances' },
    turnaround: { en: '2 – 5 Hours', ur: '2 – 5 Ghante' },
    warranty: { en: 'Parts Warranty', ur: 'Parts Warranty' },
  },
  {
    service: {
      en: 'Electric Motor & Water Pump Copper Winding',
      ur: 'Motor Winding aur Water Pump Repair',
    },
    category: { en: 'Motors & Power', ur: 'Motors aur Power' },
    turnaround: { en: 'Same Day / 24 Hr', ur: 'Usi Din / 24 Ghante' },
    warranty: { en: 'Copper Guarantee', ur: 'Copper Guarantee' },
  },
  {
    service: {
      en: 'UPS & Inverter Fault Diagnostics',
      ur: 'UPS aur Inverter Repair',
    },
    category: { en: 'Motors & Power', ur: 'Motors aur Power' },
    turnaround: { en: '3 – 5 Hours', ur: '3 – 5 Ghante' },
    warranty: { en: 'Service Warranty', ur: 'Kaam Warranty' },
  },
  {
    service: {
      en: 'Washing Machine, Electric Geyser & Electric Heater',
      ur: 'Washing Machine, Geyser aur Electric Heater',
    },
    category: { en: 'Home Appliances', ur: 'Gharelu Appliances' },
    turnaround: { en: '2 – 5 Hours', ur: '2 – 5 Ghante' },
    warranty: { en: 'Safety & Load Tested', ur: 'Load Test Shamil' },
  },
  {
    service: {
      en: 'Micro Oven & Electric Iron Bench Service',
      ur: 'Micro Oven aur Electric Iron (Istari) Repair',
    },
    category: { en: 'Home Appliances', ur: 'Gharelu Appliances' },
    turnaround: { en: '1 – 3 Hours', ur: '1 – 3 Ghante' },
    warranty: { en: 'Bench Tested', ur: 'Test ke Baad Waapsi' },
  },
  {
    service: {
      en: 'Complete Building Maintenance (Electrical, Plumbing, Carpentry, Masonry, Painting, Civil)',
      ur: 'Building Maintenance (Electrician, Plumber, Carpenter, Mistri, Painter, Civil)',
    },
    category: { en: 'Building Maintenance', ur: 'Building Maintenance' },
    turnaround: { en: 'Same-Day / Scheduled', ur: 'Usi Din / Scheduled' },
    warranty: { en: 'Site Checked', ur: 'Site Inspection' },
  },
];

export const WORKSHOP_STEPS: {
  step: string;
  title: Record<Language, string>;
  detail: Record<Language, string>;
}[] = [
  {
    step: '01',
    title: { en: 'All Companies Handled', ur: 'Tamam Companies ka Kaam' },
    detail: {
      en: 'From Dawlance, Haier, Gree, and Kenwood to Pel, Orient, Samsung, and LG—we service and repair every major appliance and AC brand.',
      ur: 'Dawlance, Haier, Gree, Kenwood, Pel, Orient, Samsung aur LG samet har company ke AC, fridge, UPS aur gharelu appliances ki repair.',
    },
  },
  {
    step: '02',
    title: { en: 'Pure Copper & Genuine Spares', ur: 'Khalis Copper aur Asli Parts' },
    detail: {
      en: 'Motor windings are done strictly with pure enameled copper wire, and every replaced relay, capacitor, or element is tested before fitting.',
      ur: 'Motor winding sirf khalis copper taar se ki jati hai aur har relay, capacitor ya element check karke lagaya jata hai.',
    },
  },
  {
    step: '03',
    title: { en: 'Direct Supervision in DHA Phase II', ur: 'Syed Amir Shah ki Nigrani' },
    detail: {
      en: 'Led by Syed Amir Shah at Sector J, Plaza # 35, DHA Phase II Islamabad—every unit is load-tested before handover or home call completion.',
      ur: 'Sector J, Plaza # 35, DHA Phase II Islamabad mein Syed Amir Shah ki nigrani mein har machine ko load test ke baad customer ke hawale kiya jata hai.',
    },
  },
];
