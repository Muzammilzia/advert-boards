import { descriptions } from "./descriptions";

type Range = [number, number];

type Site = {
  id: string;
  slug: keyof typeof descriptions;
  title: string;
  area: string;
  city: string;
  address: string;
  landmark: string;
  latitude: number;
  longitude: number;
  format: string;
  image: string;
  alt: string;
  featured: boolean;
  owner: { id: string; name: string };
  width: number;
  height: number;
  physical: {
    structure: string;
    classification: string;
    mounting: string;
    heightAboveGroundFt: number;
    faces: number;
    side: string;
    facing: string;
    direction: string;
    roadSide: string;
    lighting: string;
    lightingHours: string;
    obstructions: string;
    material: string;
  };
  digital?: {
    resolution: string;
    pixelPitchMm: number;
    slotSeconds: number;
    loopSeconds: number;
    slotsPerLoop: number;
    playsPerDay: number;
    operatingHours: string;
    fileTypes: string[];
    maxFileMb: number;
    audio: boolean;
  };
  transit?: { route: string; fleetSize: number; tripsPerDay: number; operatingHours: string };
  audience: {
    vehiclesPerDay: number;
    footfallPerDay: number;
    dailyReach: Range;
    monthlyImpressions: number;
    monthlyUniqueReach: number;
    occupancy: Range;
    speedKmh: Range;
    dwellSeconds: Range;
    visibilityMetres: Range;
    peakHours: string[];
    corridor: string;
    demographics: string[];
    composition: { cars: number; motorcycles: number; transit: number; pedestrians: number };
  };
  rate: number;
  costs: { printing: number; installation: number; removal: number };
  available: boolean;
  autoBook: boolean;
  negotiable: boolean;
  leadHours: number;
  minDays: number;
};

const karachi = { id: "1", name: "Karachi Outdoor Media" };
const lahore = { id: "4", name: "Canal City Media" };
const islamabad = { id: "5", name: "Capital Outdoor" };

const sites: Site[] = [
  {
    id: "AB-1001", slug: "shahrah-e-faisal", title: "Shahrah-e-Faisal · Airport approach",
    city: "Karachi", area: "Shahrah-e-Faisal", address: "Shahrah-e-Faisal, PECHS Block 6", landmark: "Nursery flyover",
    latitude: 24.8591, longitude: 67.0652, format: "Billboard", featured: true, owner: karachi,
    image: "/roam.webp", alt: "Roam billboard beside a palm-lined road", width: 40, height: 20,
    physical: {
      structure: "Monopole", classification: "Premium", mounting: "Steel pole", heightAboveGroundFt: 35,
      faces: 2, side: "Face A", facing: "West", direction: "Towards the airport", roadSide: "Left",
      lighting: "Front-lit", lightingHours: "18:00–00:00", obstructions: "Palm trees near the service lane", material: "Printed vinyl",
    },
    audience: {
      vehiclesPerDay: 42000, footfallPerDay: 6500, dailyReach: [72000, 94000], monthlyImpressions: 2490000,
      monthlyUniqueReach: 530000, occupancy: [1.6, 2.1], speedKmh: [35, 55], dwellSeconds: [12, 24],
      visibilityMetres: [180, 320], peakHours: ["08:00–10:00", "17:00–20:00"], corridor: "Airport commuter route",
      demographics: ["Office commuters", "Air travellers", "Students"],
      composition: { cars: 45, motorcycles: 32, transit: 15, pedestrians: 8 },
    },
    rate: 350000, available: true, costs: { printing: 25000, installation: 15000, removal: 5000 },
    autoBook: false, negotiable: true, leadHours: 48, minDays: 7,
  },
  {
    id: "AB-1002", slug: "gulberg", title: "Gulberg · Main Market wall",
    city: "Lahore", area: "Gulberg", address: "Main Market, Gulberg II", landmark: "Main Market roundabout",
    latitude: 31.5239, longitude: 74.3525, format: "Wall poster", featured: false, owner: lahore,
    image: "/poster-club-c.webp", alt: "Verde poster on a sunlit wall", width: 24, height: 10,
    physical: {
      structure: "Shop façade", classification: "Street level", mounting: "Wall frame", heightAboveGroundFt: 5,
      faces: 1, side: "Front", facing: "South", direction: "Towards Main Market", roadSide: "Right",
      lighting: "Unlit", lightingHours: "Daylight only", obstructions: "Parked cars at street level", material: "Weatherproof vinyl",
    },
    audience: {
      vehiclesPerDay: 18500, footfallPerDay: 15600, dailyReach: [38000, 55000], monthlyImpressions: 1395000,
      monthlyUniqueReach: 290000, occupancy: [1.4, 2], speedKmh: [15, 30], dwellSeconds: [30, 65],
      visibilityMetres: [35, 95], peakHours: ["12:00–15:00", "18:00–22:00"], corridor: "Shopping and dining district",
      demographics: ["Shoppers", "Diners", "Young professionals"],
      composition: { cars: 32, motorcycles: 24, transit: 10, pedestrians: 34 },
    },
    rate: 140000, available: true, costs: { printing: 12000, installation: 6000, removal: 2000 },
    autoBook: true, negotiable: false, leadHours: 48, minDays: 7,
  },
  {
    id: "AB-1003", slug: "clifton", title: "Clifton · Coastal LED screen",
    city: "Karachi", area: "Clifton", address: "Marine Promenade, Block 4, Clifton", landmark: "Dolmen Mall Clifton",
    latitude: 24.8019, longitude: 67.0305, format: "Digital billboard", featured: true,
    owner: { id: "3", name: "Clifton Digital" },
    image: "/tidal.webp", alt: "Curved digital screen at a busy intersection", width: 60, height: 20,
    physical: {
      structure: "Curved LED screen", classification: "Premium", mounting: "Building façade", heightAboveGroundFt: 26,
      faces: 1, side: "Corner display", facing: "Southwest", direction: "Towards Clifton", roadSide: "Left",
      lighting: "Self-lit LED", lightingHours: "08:00–00:00", obstructions: "None reported", material: "Outdoor LED panels",
    },
    digital: {
      resolution: "1920 × 640 px", pixelPitchMm: 9.5, slotSeconds: 10, loopSeconds: 60, slotsPerLoop: 6,
      playsPerDay: 960, operatingHours: "08:00–00:00", fileTypes: ["MP4", "JPG", "PNG"], maxFileMb: 100, audio: false,
    },
    audience: {
      vehiclesPerDay: 51000, footfallPerDay: 22000, dailyReach: [85000, 124000], monthlyImpressions: 3135000,
      monthlyUniqueReach: 710000, occupancy: [1.6, 2.1], speedKmh: [18, 35], dwellSeconds: [35, 70],
      visibilityMetres: [150, 280], peakHours: ["13:00–16:00", "18:00–23:00"], corridor: "Coastal retail district",
      demographics: ["Families", "Shoppers", "Office workers"],
      composition: { cars: 46, motorcycles: 22, transit: 11, pedestrians: 21 },
    },
    rate: 480000, available: false, costs: { printing: 0, installation: 0, removal: 0 },
    autoBook: true, negotiable: true, leadHours: 4, minDays: 1,
  },
  {
    id: "AB-1004", slug: "blue-area", title: "Blue Area · Station panel",
    city: "Islamabad", area: "Blue Area", address: "Jinnah Avenue, Blue Area", landmark: "Stock Exchange Metro station",
    latitude: 33.7124, longitude: 73.0578, format: "Bus shelter", featured: false, owner: islamabad,
    image: "/zest.webp", alt: "Yellow Zest poster at a shaded bus stop", width: 4, height: 6,
    physical: {
      structure: "Bus shelter", classification: "Street furniture", mounting: "Shelter lightbox", heightAboveGroundFt: 1,
      faces: 2, side: "Outside panel", facing: "East", direction: "Towards F-8", roadSide: "Left",
      lighting: "Backlit", lightingHours: "17:30–23:30", obstructions: "Buses during boarding", material: "Backlit film",
    },
    audience: {
      vehiclesPerDay: 12000, footfallPerDay: 9700, dailyReach: [22000, 33000], monthlyImpressions: 825000,
      monthlyUniqueReach: 138000, occupancy: [1.4, 2], speedKmh: [15, 30], dwellSeconds: [60, 180],
      visibilityMetres: [8, 40], peakHours: ["07:30–09:30", "16:00–19:00"], corridor: "Business district transit stop",
      demographics: ["Bus passengers", "Office workers", "Pedestrians"],
      composition: { cars: 25, motorcycles: 12, transit: 28, pedestrians: 35 },
    },
    rate: 65000, available: true, costs: { printing: 3500, installation: 1800, removal: 700 },
    autoBook: true, negotiable: false, leadHours: 24, minDays: 7,
  },
  {
    id: "AB-1005", slug: "canal-road", title: "Canal Road · Bus wrap",
    city: "Lahore", area: "Canal Road", address: "Canal Bank Road, campus corridor", landmark: "Punjab University",
    latitude: 31.4855, longitude: 74.3004, format: "Transit advertising", featured: false, owner: lahore,
    image: "/transit.webp", alt: "Bus with a green and yellow Mango wrap", width: 30, height: 7,
    physical: {
      structure: "City bus", classification: "Mobile display", mounting: "Adhesive wrap", heightAboveGroundFt: 3,
      faces: 2, side: "Passenger side", facing: "Outward", direction: "Both directions", roadSide: "Varies along route",
      lighting: "Unlit", lightingHours: "Daylight only", obstructions: "Passing vehicles", material: "Removable vinyl",
    },
    transit: { route: "Thokar Niaz Baig to Muslim Town", fleetSize: 1, tripsPerDay: 8, operatingHours: "06:00–22:00" },
    audience: {
      vehiclesPerDay: 24500, footfallPerDay: 8200, dailyReach: [36000, 58000], monthlyImpressions: 1410000,
      monthlyUniqueReach: 345000, occupancy: [1.5, 2.2], speedKmh: [15, 45], dwellSeconds: [8, 28],
      visibilityMetres: [12, 65], peakHours: ["07:00–10:00", "15:00–18:00"], corridor: "University and commuter route",
      demographics: ["Students", "Commuters", "Campus staff"],
      composition: { cars: 33, motorcycles: 29, transit: 21, pedestrians: 17 },
    },
    rate: 110000, available: true, costs: { printing: 16000, installation: 8000, removal: 4000 },
    autoBook: false, negotiable: true, leadHours: 72, minDays: 14,
  },
  {
    id: "AB-1006", slug: "jinnah-avenue", title: "Jinnah Avenue · City centre",
    city: "Islamabad", area: "Jinnah Avenue", address: "Jinnah Avenue, F-8", landmark: "Centaurus Mall",
    latitude: 33.7078, longitude: 73.0496, format: "Billboard", featured: false, owner: islamabad,
    image: "/fast-lane.webp", alt: "Sprint running shoe billboard above a boulevard", width: 48, height: 14,
    physical: {
      structure: "Gantry sign", classification: "Premium", mounting: "Overhead gantry", heightAboveGroundFt: 24,
      faces: 2, side: "Face B", facing: "West", direction: "Towards the city centre", roadSide: "Overhead",
      lighting: "Front-lit", lightingHours: "18:00–23:00", obstructions: "None reported", material: "Flex banner",
    },
    audience: {
      vehiclesPerDay: 33000, footfallPerDay: 5100, dailyReach: [54000, 74000], monthlyImpressions: 1920000,
      monthlyUniqueReach: 405000, occupancy: [1.6, 2.1], speedKmh: [30, 50], dwellSeconds: [14, 30],
      visibilityMetres: [190, 330], peakHours: ["08:00–10:00", "16:30–19:30"], corridor: "City centre arterial road",
      demographics: ["Professionals", "Shoppers", "Visitors"],
      composition: { cars: 52, motorcycles: 23, transit: 17, pedestrians: 8 },
    },
    rate: 275000, available: false, costs: { printing: 20000, installation: 12000, removal: 4500 },
    autoBook: false, negotiable: true, leadHours: 48, minDays: 7,
  },
];

export const spaces = sites.map(site => {
  const cpm = site.rate * 1000 / site.audience.monthlyImpressions;
  return {
    ...site,
    description: descriptions[site.slug],
    size: site.width + " × " + site.height + " ft",
    unit: "ft",
    displayAreaSqFt: site.width * site.height,
    orientation: site.width > site.height ? "Landscape" : "Portrait",
    displayFormat: site.digital ? "Digital" : "Static",
    audience: {
      ...site.audience,
      cpm,
      methodology: "Illustrative estimates using passing traffic, occupancy, pedestrian counts and viewing time. Impressions include repeat exposure. Unique reach counts each person once per month.",
    },
    pricing: {
      currency: "PKR", unit: "month", monthly: site.rate, ...site.costs,
      negotiable: site.negotiable, acceptsQuotes: true,
      discountPercent: 10, discountMinDays: 90,
    },
    booking: {
      minDays: site.minDays, maxDays: 365, autoBook: site.autoBook, leadHours: site.leadHours,
      cancellation: "Free cancellation until 7 days before the start date. Production costs already incurred are excluded.",
      restrictions: ["Tobacco", "Gambling", "Adult content"],
      // Relative demo intervals keep the preview usable regardless of the visitor's date.
      bookedOffsets: site.available ? [[42, 49], [78, 84]] : [[0, 12], [54, 60]],
    },
    verification: {
      ownership: "Verified", permission: "NOC on file", permissionExpiry: "2028-12-31",
      approval: "Approved", audit: "Verified active", lastVerified: "2026-12-14",
    },
    status: "Published", createdAt: "2026-09-03", updatedAt: "2026-12-20",
    media: {
      cover: site.image,
      gallery: [
        { kind: "Cover", src: site.image, alt: site.alt },
        { kind: "Daytime", src: "/zest.webp", alt: "Daytime shelter example" },
        { kind: "Nighttime", src: "/tidal.webp", alt: "Evening digital screen example" },
        { kind: "Driver’s view", src: "/fast-lane.webp", alt: "Roadside visibility example" },
        { kind: "Past campaign", src: "/poster-club-c.webp", alt: "Previous wall poster example" },
      ].map((photo, i, photos) => {
        const match = photos.find((other, j) => j > 0 && other.src === site.image);
        if (!i && match) return { ...photo, kind: "Cover · " + match.kind };
        return photo === match
          ? { src: "/roam.webp", alt: "Roadside billboard example", kind: "Roadside view" }
          : photo;
      }),
      locationVideo: "/previews" + site.image.replace(".webp", ".mp4"),
    },
  };
});

export type Space = typeof spaces[number];

export function money(rate: number) {
  return "PKR " + rate.toLocaleString("en-US", { maximumFractionDigits: 2 });
}
