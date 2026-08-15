export type WestGodavariLocation = {
  slug: string;
  name: string;
  district: string;
  summary: string;
  farmNote: string;
  crops: string[];
  equipmentPriorities: string[];
};

export const westGodavariLocations: WestGodavariLocation[] = [
  {
    slug: "bhimavaram",
    name: "Bhimavaram",
    district: "West Godavari",
    summary: "Farm equipment guidance for paddy, aquaculture-supporting farms, coconut, cocoa and oil-palm growing areas around Bhimavaram.",
    farmNote: "Wet-field preparation, crop spraying and seasonal labour saving are common equipment priorities for farms around Bhimavaram.",
    crops: ["Paddy", "Coconut", "Cocoa", "Oil Palm"],
    equipmentPriorities: ["Sprayer", "Rotovators", "Weeder", "Wheels"],
  },
  {
    slug: "tadepalligudem",
    name: "Tadepalligudem",
    district: "West Godavari",
    summary: "Agricultural machinery enquiries for paddy, cocoa, oil palm and coconut farms in and around Tadepalligudem.",
    farmNote: "Choose equipment according to crop spacing, tractor HP, field condition and the acreage you need to cover in a working day.",
    crops: ["Paddy", "Cocoa", "Oil Palm", "Coconut"],
    equipmentPriorities: ["Sprayer", "Weeder", "Rotovators", "Seed Drilling Equipment"],
  },
  {
    slug: "tanuku",
    name: "Tanuku",
    district: "West Godavari",
    summary: "Sprayers, rotavators, power weeders and supporting farm machinery for growers across the Tanuku farming belt.",
    farmNote: "Compact machines can help with inter-cultivation while tractor-mounted equipment supports faster preparation and spraying across larger fields.",
    crops: ["Paddy", "Coconut", "Cocoa", "Oil Palm"],
    equipmentPriorities: ["Sprayer", "Rotovators", "Weeder", "Ploughs"],
  },
  {
    slug: "palakollu",
    name: "Palakollu",
    district: "West Godavari",
    summary: "Farm machinery price, delivery and product guidance for coconut, paddy, cocoa and oil-palm growers near Palakollu.",
    farmNote: "Orchard and plantation farms benefit from equipment selected for row access, spray reach and practical operation in local field conditions.",
    crops: ["Coconut", "Paddy", "Cocoa", "Oil Palm"],
    equipmentPriorities: ["Sprayer", "Weeder", "Wheels", "Rotovators"],
  },
  {
    slug: "narasapuram",
    name: "Narasapuram",
    district: "West Godavari",
    summary: "Agricultural equipment and delivery enquiries for paddy, coconut, cocoa and oil-palm farms around Narasapuram.",
    farmNote: "Tell our team your crop, acreage and tractor model so the recommended sprayer, tillage tool or weeder suits your farm.",
    crops: ["Paddy", "Coconut", "Cocoa", "Oil Palm"],
    equipmentPriorities: ["Sprayer", "Rotovators", "Wheels", "Ploughs"],
  },
];

export const getWestGodavariLocation = (slug?: string) =>
  westGodavariLocations.find((location) => location.slug === slug);
