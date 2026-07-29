export interface GalleryItem {
  id: string;
  title: string;
  category: 'On-grid' | 'Off-grid' | 'Hybrid' | 'Micro Inverter';
  imageUrl: string;
  location: string;
  capacity: string;
  description: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  iconName: string;
}

export const companyInfo = {
  name: "PV Ongrid Solar",
  tagline: "Powering Homes & Businesses with High-Performance Clean Solar Energy",
  phone: "+91 98765 43210",
  altPhone: "+91 94470 00000",
  email: "info@pvongridsolar.com",
  address: "Power View, Punthalathazham, Kollam, Kerala 691004",
  googleMapsUrl: "https://maps.google.com/?q=Punthalathazham+Kollam+Kerala",
  workingHours: "Monday – Saturday: 9:00 AM – 6:30 PM",
  foundedYear: "2018",
  yearsExperience: "8+",

  stats: [
    { label: "Years Experience", value: "8+", suffix: " Yrs (Est. 2018)" },
    { label: "Installations Completed", value: "550+", suffix: "kW+" },
    { label: "Warranty Years", value: "25", suffix: " Years" },
    { label: "Electricity Saved", value: "85%", suffix: " Avg." },
    { label: "KSEB Approvals", value: "100%", suffix: " Guaranteed" }
  ],

  services: [
    {
      id: "ongrid",
      title: "On-Grid Solar Systems",
      shortDesc: "Slash monthly KSEB electricity bills down to near zero with grid-tied export and net metering.",
      fullDesc: "Our On-Grid solar solutions synchronize directly with the local electrical grid. Excess electricity generated during peak sunlight hours is automatically fed back to the grid via KSEB bi-directional net meters, earning power credits that drastically minimize utility costs.",
      benefits: [
        "Maximum ROI & fastest payback period (3-4 years)",
        "Zero battery maintenance cost",
        "KSEB bi-directional net metering integration",
        "Automated sync with main grid utility supply"
      ],
      iconName: "Sun"
    },
    {
      id: "offgrid",
      title: "Off-Grid Solar Systems",
      shortDesc: "Complete energy independence with high-capacity battery storage for zero power cuts.",
      fullDesc: "Built for total energy self-reliance and remote locations. Off-grid systems store solar energy in tubular or tubular gel batteries, ensuring uninterrupted power for lights, fans, and key appliances regardless of utility grid availability.",
      benefits: [
        "100% independent from KSEB grid outages",
        "Reliable continuous power reserve",
        "Deep-cycle solar battery backup",
        "Ideal for remote homes, farms & critical facilities"
      ],
      iconName: "BatteryCharging"
    },
    {
      id: "hybrid",
      title: "Hybrid Solar Systems",
      shortDesc: "The ultimate solution combining grid bill savings with smart lithium battery backup.",
      fullDesc: "Hybrid systems offer the best of both worlds. They export surplus energy to the grid for monetary savings while keeping lithium battery reserves charged for seamless emergency power during grid failure.",
      benefits: [
        "Continuous power during load shedding & storms",
        "Smart load management & peak shaving",
        "Compatible with high-efficiency lithium LiFePO4 batteries",
        "Grid export earnings combined with back-up security"
      ],
      iconName: "Zap"
    },
    {
      id: "micro-inverter",
      title: "Micro Inverter Projects",
      shortDesc: "Panel-level optimization for peak yield, zero single point of failure, and mobile tracking.",
      fullDesc: "Utilizing top-tier Enphase Micro Inverters, each solar panel operates independently at peak efficiency. Shading on one panel or complex roof angles will never degrade the output of remaining solar arrays.",
      benefits: [
        "Panel-level MPPT tracking & zero loss from shade",
        "Granular per-panel smartphone app telemetry",
        "Substantially safer with low voltage AC wiring",
        "25-year micro inverter warranty"
      ],
      iconName: "Cpu"
    }
  ] as ServiceDetail[],

  whyChooseUs: [
    {
      title: "8+ Years Proven Solar Experience",
      desc: "Established in 2018, delivering over 8 years of certified engineering excellence and 550+ kW installations.",
      icon: "Award"
    },
    {
      title: "KSEB Net Metering Handling",
      desc: "We manage all official paperwork, inspection processing, and KSEB approval for bi-directional meters.",
      icon: "FileCheck"
    },
    {
      title: "Tier-1 Certified Hardware",
      desc: "We deploy exclusively top-rated solar modules with 25 to 30-year performance warranties.",
      icon: "Award"
    },
    {
      title: "Dedicated Local Technical Team",
      desc: "Our certified engineers provide rapid on-site maintenance and support.",
      icon: "MapPin"
    },
    {
      title: "Zero Down-Payment EMI Options",
      desc: "Affordable solar finance plans with flexible monthly installments to start saving immediately.",
      icon: "CreditCard"
    },
    {
      title: "Custom Rooftop Structural Design",
      desc: "Galvanized aluminum and GI structures customized for Kerala's monsoons and high wind speeds.",
      icon: "Shield"
    }
  ],

  pricingPackages: [
    {
      title: "3 kW On-Grid System",
      idealFor: "Small Homes & Residences (2-3 BHK)",
      estSavings: "₹3,500 - ₹4,500 / mo",
      features: [
        "Tier-1 Mono PERC / Bifacial Panels",
        "High-Efficiency String On-Grid Inverter",
        "Complete KSEB Net Metering Approval",
        "Heavy-duty Aluminum Roof Mounting",
        "5 Years Complimentary On-Site AMC Support"
      ],
      recommended: false
    },
    {
      title: "5 kW Hybrid System",
      idealFor: "Medium Homes & Small Business",
      estSavings: "₹6,500 - ₹8,500 / mo",
      features: [
        "Top-Tier Bifacial Solar Modules",
        "Deye / Hykon Smart Hybrid Inverter",
        "High-Life LiFePO4 Lithium Battery Reserve",
        "Smart Smartphone Live Monitoring App",
        "25-Year Performance Panel Warranty"
      ],
      recommended: true
    },
    {
      title: "10 kW Commercial Project",
      idealFor: "Commercial Buildings, Schools & Factories",
      estSavings: "₹15,000+ / mo",
      features: [
        "Ultra High Wattage Bifacial Solar Modules",
        "Multi-MPPT Micro / String Inverters",
        "Custom Elevated Rooftop Structural Engineering",
        "Surge Protection & Lightning Arrester Setup",
        "Priority 24/7 Field Maintenance Support"
      ],
      recommended: false
    }
  ],

  brands: {
    panels: [
      "Adani Solar", "Waaree", "Luminous", "Vikram Solar", 
      "Loom Solar", "Havells", "Microtek", "UTL Solar", 
      "Anchor", "Eastman", "Gautam Solar", "Emmvee", "Vsole"
    ],
    inverters: [
      "Deye", "Enphase", "Growatt", "Luminous", 
      "Microtek", "Waaree", "Havells", "Eastman", "UTL"
    ],
    hybridAndBattery: [
      "Deye Hybrid", "Feston Lithium", "Hykon Storage", "Luminous LiFePO4"
    ],
    microInverter: [
      "Enphase Energy (USA)"
    ]
  },

  mockGallery: [
    {
      id: "1",
      title: "5kW Residential On-Grid Rooftop System",
      category: "On-grid",
      imageUrl: "/images/hero_solar.png",
      location: "Punthalathazham",
      capacity: "5 kW",
      description: "Installed high-efficiency Mono PERC panels with bi-directional net metering for zero electricity bill."
    },
    {
      id: "2",
      title: "10kW Hybrid Solar System with Lithium Reserve",
      category: "Hybrid",
      imageUrl: "/images/hybrid_battery.png",
      location: "Kottarakkara",
      capacity: "10 kW",
      description: "Custom hybrid solution with Deye inverter and lithium battery backup for uninterruptible power."
    },
    {
      id: "3",
      title: "Enphase Micro Inverter Luxury Villa Project",
      category: "Micro Inverter",
      imageUrl: "/images/micro_inverter_solar.png",
      location: "Karunagappally",
      capacity: "7.5 kW",
      description: "Panel-level optimization with Enphase micro inverters offering live mobile monitoring per panel."
    },
    {
      id: "4",
      title: "3kW Off-Grid Storage System for Farmhouse",
      category: "Off-grid",
      imageUrl: "/images/offgrid_farmhouse.png",
      location: "Chathannoor",
      capacity: "3 kW",
      description: "Independent off-grid power generator with heavy-duty solar battery bank."
    },
    {
      id: "5",
      title: "15kW Commercial On-Grid Solar Plant",
      category: "On-grid",
      imageUrl: "/images/commercial_solar.png",
      location: "Power View",
      capacity: "15 kW",
      description: "Elevated structure on commercial roof delivering over 65 units of clean solar electricity per day."
    },
    {
      id: "6",
      title: "8kW Hybrid Power Installation for Office Complex",
      category: "Hybrid",
      imageUrl: "/images/rooftop_installation.png",
      location: "Punthalathazham",
      capacity: "8 kW",
      description: "Seamless grid export and lithium battery emergency backup system."
    }
  ] as GalleryItem[]
};