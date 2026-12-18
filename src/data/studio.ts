export type ServiceCategory =
  | "All"
  | "Residential Spaces"
  | "Commercial & Planning"
  | "Architectural Elements & Finishes";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  description: string;
  deliverables: string[];
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: "Residential" | "Commercial" | "Millwork & Architecture";
  location: string;
  area: string;
  year: string;
  image: string;
  summary: string;
  servicesUsed: string[];
  materials: string[];
}

export interface HeroSlide {
  id: string;
  index: string;
  eyebrow: string;
  headline: string;
  accentWord: string;
  subtitle: string;
  image: string;
  projectTag: string;
}

export const STUDIO_INFO = {
  name: "The Universal Interiors",
  shortMark: "TUI",
  foundedYear: 2006,
  yearsInBusiness: "20+",
  experienceLabel: "20 Years of Spatial Craft",
  city: "Ludhiana, Punjab",
  address: {
    line1: "B-20-2109/1450, near New Hotel Onn, Near Yes Bank",
    line2: "Gobind Nagar, Krishna Nagar",
    cityStatePin: "Ludhiana, Punjab 141001",
    full: "B-20-2109/1450, near New Hotel Onn, Near Yes Bank, Gobind Nagar, Krishna Nagar, Ludhiana, Punjab 141001",
  },
  landmarks: ["Near New Hotel Onn", "Near Yes Bank", "Gobind Nagar · Krishna Nagar"],
  hours: "Monday – Saturday · 10:00 AM – 7:30 PM",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=B-20-2109%2F1450%2C+near+New+Hotel+Onn%2C+Near+Yes+Bank%2C+Gobind+Nagar%2C+Krishna+Nagar%2C+Ludhiana%2C+Punjab+141001",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "living-sanctuary",
    index: "01",
    eyebrow: "Est. 2006 · 20 Years in Business",
    headline: "Timeless Interior",
    accentWord: "Architecture",
    subtitle:
      "Refined residential and commercial spaces crafted with quiet proportion, honest materiality, and two decades of execution mastery in Ludhiana.",
    image: "/images/hero-living.jpg",
    projectTag: "Living Room & Interior Architecture",
  },
  {
    id: "bedroom-wardrobe",
    index: "02",
    eyebrow: "Bespoke Joinery & Spatial Calm",
    headline: "Tailored Private",
    accentWord: "Suites",
    subtitle:
      "Harmonizing bedroom design, integrated wardrobe millwork, soft indirect lighting, and tactile linen finishes for restorative daily living.",
    image: "/images/bedroom-wardrobe.jpg",
    projectTag: "Bedroom & Wardrobe Design",
  },
  {
    id: "commercial-office",
    index: "03",
    eyebrow: "Commercial & Executive Environments",
    headline: "Purpose-Built",
    accentWord: "Workspaces",
    subtitle:
      "From strategic room planning to acoustic wall systems and custom executive desks — commercial interiors engineered for clarity and poise.",
    image: "/images/commercial-office.jpg",
    projectTag: "Commercial & Office Space Design",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "interior-architectural-design",
    number: "01",
    title: "Interior architectural design",
    category: "Commercial & Planning",
    description:
      "Structural spatial layouts, ceiling volumes, circulation axes, and architectural detailing that define the bone structure of every room.",
    deliverables: ["2D/3D spatial layouts", "Elevation & section drawings", "Lighting & ceiling plans"],
  },
  {
    id: "room-planning",
    number: "02",
    title: "Room planning",
    category: "Commercial & Planning",
    description:
      "Proportion-led furniture zoning, daylight orientation, and ergonomic flow to make compact and expansive floor plates feel effortless.",
    deliverables: ["Zoning schematics", "Traffic flow optimization", "Scale furniture placement"],
  },
  {
    id: "living-room-design",
    number: "03",
    title: "Living room design",
    category: "Residential Spaces",
    description:
      "Inviting architectural living spaces balancing feature walls, bespoke seating proportions, natural light, and warm conversational focal points.",
    deliverables: ["Feature wall geometry", "Custom seating layouts", "Layered ambient lighting"],
  },
  {
    id: "bedroom-design",
    number: "04",
    title: "Bedroom design",
    category: "Residential Spaces",
    description:
      "Serene master and guest suites designed around acoustic calm, tailored headboard millwork, soft textiles, and restful evening illumination.",
    deliverables: ["Bed-wall architecture", "Soft cove lighting", "Acoustic & drapery layering"],
  },
  {
    id: "dining-room-design",
    number: "05",
    title: "Dining room design",
    category: "Residential Spaces",
    description:
      "Sculptural dining environments anchored by bespoke table proportions, crockery credenzas, statement pendant lighting, and seamless kitchen flow.",
    deliverables: ["Dining focal framing", "Crockery & bar joinery", "Statement fixture placement"],
  },
  {
    id: "commercial-interior-design",
    number: "06",
    title: "Commercial interior design",
    category: "Commercial & Planning",
    description:
      "Brand-aligned retail showrooms, hospitality lounges, clinics, and studios crafted to leave a lasting impression while withstanding daily footfall.",
    deliverables: ["Brand spatial identity", "Durable surface specs", "Turnkey site coordination"],
  },
  {
    id: "office-space-design",
    number: "07",
    title: "Office space design",
    category: "Commercial & Planning",
    description:
      "Executive cabins, collaborative studios, glass-partitioned meeting rooms, and ergonomic workstations built for focus and modern leadership.",
    deliverables: ["Executive suite planning", "Acoustic glass partitions", "Task & conference lighting"],
  },
  {
    id: "wardrobe-design",
    number: "08",
    title: "Wardrobe design",
    category: "Architectural Elements & Finishes",
    description:
      "Floor-to-ceiling hinged, sliding, and walk-in wardrobe systems in fluted veneer, matte lacquer, and bronze-framed glass with organized internals.",
    deliverables: ["Walk-in closet layouts", "Fluted & glass shutters", "Sensor-lit internal organizers"],
  },
  {
    id: "door-design",
    number: "09",
    title: "Door design",
    category: "Architectural Elements & Finishes",
    description:
      "Architectural main entrances, flush concealed-frame doors, and bespoke timber pivot doors detailed with minimal shadow gaps and brass hardware.",
    deliverables: ["Pivot & flush profiles", "Veneer & groove detailing", "Architectural hardware pairing"],
  },
  {
    id: "window-design",
    number: "10",
    title: "Window design",
    category: "Architectural Elements & Finishes",
    description:
      "Slim-profile fenestration framing, bay seating niches, double-glazed thermal treatments, and tailored sheer-to-blackout drapery tracks.",
    deliverables: ["Slim-frame proportions", "Pelmet & concealed tracks", "Daylight & glare control"],
  },
  {
    id: "flooring-selection",
    number: "11",
    title: "Flooring selection",
    category: "Architectural Elements & Finishes",
    description:
      "Curated Italian marble, honed travertine, engineered European oak, and large-format porcelain layouts with crisp inlay and skirting details.",
    deliverables: ["Stone & wood pairing", "Pattern & joint mapping", "Flush skirting transitions"],
  },
  {
    id: "interior-painting",
    number: "12",
    title: "Interior painting",
    category: "Architectural Elements & Finishes",
    description:
      "Mineral limewash textures, velvety low-VOC matte emulsions, and neutral tonal palettes calibrated carefully against natural and artificial light.",
    deliverables: ["Light-tested shade boards", "Textured plaster & limewash", "Precision trim finishes"],
  },
  {
    id: "interior-decorating",
    number: "13",
    title: "Interior decorating",
    category: "Residential Spaces",
    description:
      "Cohesive soft furnishings, bespoke upholstery, tailored curtains, rugs, and tonal styling that bring warmth and livability to architectural shells.",
    deliverables: ["Upholstery & fabric curation", "Custom rug sizing", "Room-by-room styling"],
  },
  {
    id: "home-decor-selection",
    number: "14",
    title: "Home decor selection",
    category: "Residential Spaces",
    description:
      "Final layer curation of sculptural objects, framed artwork, architectural mirrors, botanical vessels, and accent lamps for a gallery-grade finish.",
    deliverables: ["Art & mirror placement", "Sculptural object sourcing", "Tablescape & shelf styling"],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "sarabha-residence",
    index: "01",
    title: "The Travertine Pavilion Residence",
    category: "Residential",
    location: "Sarabha Nagar, Ludhiana",
    area: "4,800 sq. ft.",
    year: "2025",
    image: "/images/hero-living.jpg",
    summary:
      "A sunlit multi-generational home organized around a double-height travertine hearth, fluted white oak paneling, and bronze-framed garden windows.",
    servicesUsed: [
      "Interior architectural design",
      "Living room design",
      "Flooring selection",
      "Window design",
      "Home decor selection",
    ],
    materials: ["Honed Roman Travertine", "Fluted White Oak", "Dark Bronze Glazing", "Bouclé Linen"],
  },
  {
    id: "model-town-suite",
    index: "02",
    title: "Quiet Linen Master Suite & Dressing",
    category: "Residential",
    location: "Model Town, Ludhiana",
    area: "1,650 sq. ft.",
    year: "2025",
    image: "/images/bedroom-wardrobe.jpg",
    summary:
      "A tranquil bedroom and walk-in dressing sanctuary featuring floor-to-ceiling walnut and fluted glass wardrobes with warm perimeter cove lighting.",
    servicesUsed: [
      "Bedroom design",
      "Wardrobe design",
      "Room planning",
      "Interior painting",
      "Interior decorating",
    ],
    materials: ["Smoked Walnut Veneer", "Fluted Bronze Glass", "Mineral Matte Plaster", "Belgian Linen"],
  },
  {
    id: "firozpur-road-foyer",
    index: "03",
    title: "Monolith Dining & Pivot Threshold",
    category: "Millwork & Architecture",
    location: "Ferozepur Road, Ludhiana",
    area: "2,400 sq. ft.",
    year: "2024",
    image: "/images/dining-foyer.jpg",
    summary:
      "Seamless dining and foyer architecture anchored by a full-height oak pivot door, honed limestone flooring, and tactile limewash wall surfaces.",
    servicesUsed: [
      "Dining room design",
      "Door design",
      "Flooring selection",
      "Interior painting",
    ],
    materials: ["Quarter-Sawn Oak", "Honed Limestone", "Brushed Bronze Hardware", "Limewash Plaster"],
  },
  {
    id: "civil-lines-studio",
    index: "04",
    title: "Atelier Executive Office & Boardroom",
    category: "Commercial",
    location: "Civil Lines, Ludhiana",
    area: "3,200 sq. ft.",
    year: "2024",
    image: "/images/commercial-office.jpg",
    summary:
      "An executive commercial workspace balancing acoustic oak wall slats, a custom monolithic stone reception desk, and black-framed glass partitions.",
    servicesUsed: [
      "Commercial interior design",
      "Office space design",
      "Room planning",
      "Window design",
      "Interior architectural design",
    ],
    materials: ["Acoustic Oak Slats", "Nero Marquina Stone", "Anodized Steel Glass", "Linear LED Channels"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Spatial Discovery & Room Planning",
    detail:
      "We measure light, structural constraints, and daily rituals—producing scaled floor plans and clear circulation layouts before a single material is ordered.",
  },
  {
    step: "02",
    title: "Interior Architecture & Drawings",
    detail:
      "Detailed wall elevations, door and window profiles, false ceiling geometry, and electrical-lighting coordination maps tailored for clean site execution.",
  },
  {
    step: "03",
    title: "Material, Flooring & Finish Curation",
    detail:
      "Hands-on selection of stone flooring, timber veneers, wardrobe hardware, and light-tested interior paint tones at our Gobind Nagar studio.",
  },
  {
    step: "04",
    title: "Craft Execution & Decor Styling",
    detail:
      "Backed by 20 years of trusted Ludhiana craftsmen, we oversee joinery, painting, and final home decor placement down to the last textile.",
  },
];
