export type WestGodavariLocation = {
  slug: string;
  name: string;
  district: string;
  districtSlug: string;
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
    districtSlug: "west-godavari",
    summary: "Farm equipment guidance for paddy, aquaculture-supporting farms, coconut, cocoa and oil-palm growing areas around Bhimavaram.",
    farmNote: "Wet-field preparation, crop spraying and seasonal labour saving are common equipment priorities for farms around Bhimavaram.",
    crops: ["Paddy", "Coconut", "Cocoa", "Oil Palm"],
    equipmentPriorities: ["Sprayer", "Rotovators", "Weeder", "Wheels"],
  },
  {
    slug: "tadepalligudem",
    name: "Tadepalligudem",
    district: "West Godavari",
    districtSlug: "west-godavari",
    summary: "Agricultural machinery enquiries for paddy, cocoa, oil palm and coconut farms in and around Tadepalligudem.",
    farmNote: "Choose equipment according to crop spacing, tractor HP, field condition and the acreage you need to cover in a working day.",
    crops: ["Paddy", "Cocoa", "Oil Palm", "Coconut"],
    equipmentPriorities: ["Sprayer", "Weeder", "Rotovators", "Seed Drilling Equipment"],
  },
  {
    slug: "tanuku",
    name: "Tanuku",
    district: "West Godavari",
    districtSlug: "west-godavari",
    summary: "Sprayers, rotavators, power weeders and supporting farm machinery for growers across the Tanuku farming belt.",
    farmNote: "Compact machines can help with inter-cultivation while tractor-mounted equipment supports faster preparation and spraying across larger fields.",
    crops: ["Paddy", "Coconut", "Cocoa", "Oil Palm"],
    equipmentPriorities: ["Sprayer", "Rotovators", "Weeder", "Ploughs"],
  },
  {
    slug: "palakollu",
    name: "Palakollu",
    district: "West Godavari",
    districtSlug: "west-godavari",
    summary: "Farm machinery price, delivery and product guidance for coconut, paddy, cocoa and oil-palm growers near Palakollu.",
    farmNote: "Orchard and plantation farms benefit from equipment selected for row access, spray reach and practical operation in local field conditions.",
    crops: ["Coconut", "Paddy", "Cocoa", "Oil Palm"],
    equipmentPriorities: ["Sprayer", "Weeder", "Wheels", "Rotovators"],
  },
  {
    slug: "narasapuram",
    name: "Narasapuram",
    district: "West Godavari",
    districtSlug: "west-godavari",
    summary: "Agricultural equipment and delivery enquiries for paddy, coconut, cocoa and oil-palm farms around Narasapuram.",
    farmNote: "Tell our team your crop, acreage and tractor model so the recommended sprayer, tillage tool or weeder suits your farm.",
    crops: ["Paddy", "Coconut", "Cocoa", "Oil Palm"],
    equipmentPriorities: ["Sprayer", "Rotovators", "Wheels", "Ploughs"],
  },
  {
    slug: "eluru", name: "Eluru", district: "Eluru", districtSlug: "eluru",
    summary: "Farm machinery guidance for paddy, maize, tobacco and horticulture farms around Eluru.",
    farmNote: "Farmers around Eluru commonly compare tractor-compatible tillage tools, crop sprayers and labour-saving equipment for seasonal field work.",
    crops: ["Paddy", "Maize", "Tobacco", "Horticulture"], equipmentPriorities: ["Sprayer", "Rotovators", "Ploughs", "Weeder"],
  },
  {
    slug: "chintalapudi", name: "Chintalapudi", district: "Eluru", districtSlug: "eluru",
    summary: "Agricultural equipment enquiries for maize, paddy, cotton and oil-palm farms near Chintalapudi.",
    farmNote: "Equipment selection should account for soil condition, tractor HP, crop spacing and the acreage covered during each working day.",
    crops: ["Maize", "Paddy", "Cotton", "Oil Palm"], equipmentPriorities: ["Rotovators", "Sprayer", "Ploughs", "Seed Drilling Equipment"],
  },
  {
    slug: "dwaraka-tirumala", name: "Dwaraka Tirumala", district: "Eluru", districtSlug: "eluru",
    summary: "Sprayers, rotavators, weeders and farm implements for mixed-crop farms around Dwaraka Tirumala.",
    farmNote: "Compact weeders and suitable tractor implements can reduce labour requirements across field crops and plantation areas.",
    crops: ["Paddy", "Maize", "Oil Palm", "Vegetables"], equipmentPriorities: ["Weeder", "Sprayer", "Rotovators", "Ploughs"],
  },
  {
    slug: "bhimadole", name: "Bhimadole", district: "Eluru", districtSlug: "eluru",
    summary: "Farm equipment pricing and delivery guidance for paddy, oil-palm, coconut and maize growers in Bhimadole.",
    farmNote: "Reliable spraying, inter-cultivation and field-preparation equipment helps farms manage seasonal workloads efficiently.",
    crops: ["Paddy", "Oil Palm", "Coconut", "Maize"], equipmentPriorities: ["Sprayer", "Weeder", "Rotovators", "Wheels"],
  },
  {
    slug: "unguturu", name: "Unguturu", district: "Eluru", districtSlug: "eluru",
    summary: "Agricultural machinery support for paddy, maize, oil-palm and horticulture farms around Unguturu.",
    farmNote: "Share your tractor model and field conditions to compare compatible sprayers, tillage equipment and weeders.",
    crops: ["Paddy", "Maize", "Oil Palm", "Horticulture"], equipmentPriorities: ["Sprayer", "Rotovators", "Weeder", "Ploughs"],
  },
  {
    slug: "denduluru", name: "Denduluru", district: "Eluru", districtSlug: "eluru",
    summary: "Farm machinery enquiries for paddy, maize, tobacco and vegetable cultivation near Denduluru.",
    farmNote: "The right capacity and tractor compatibility can improve preparation, spraying and crop-care productivity.",
    crops: ["Paddy", "Maize", "Tobacco", "Vegetables"], equipmentPriorities: ["Sprayer", "Rotovators", "Seed Drilling Equipment", "Weeder"],
  },
  {
    slug: "amalapuram", name: "Amalapuram", district: "Dr. B. R. Ambedkar Konaseema", districtSlug: "konaseema",
    summary: "Agricultural equipment guidance for coconut, paddy, banana and aquaculture-supporting farms around Amalapuram.",
    farmNote: "Konaseema farms often need compact access, dependable spray reach and practical machines for wet-field and plantation conditions.",
    crops: ["Coconut", "Paddy", "Banana", "Oil Palm"], equipmentPriorities: ["Sprayer", "Weeder", "Wheels", "Rotovators"],
  },
  {
    slug: "mandapeta", name: "Mandapeta", district: "Dr. B. R. Ambedkar Konaseema", districtSlug: "konaseema",
    summary: "Sprayers, weeders and farm machinery for paddy, coconut, banana and vegetable growers near Mandapeta.",
    farmNote: "Compare machine width, capacity and operating needs for local wet fields, plantations and mixed-crop farms.",
    crops: ["Paddy", "Coconut", "Banana", "Vegetables"], equipmentPriorities: ["Sprayer", "Weeder", "Rotovators", "Ploughs"],
  },
  {
    slug: "ramachandrapuram", name: "Ramachandrapuram", district: "Dr. B. R. Ambedkar Konaseema", districtSlug: "konaseema",
    summary: "Farm equipment price and availability support for paddy, coconut and plantation farms around Ramachandrapuram.",
    farmNote: "Tell our team your acreage, crop and tractor HP for relevant spraying, tillage and crop-care recommendations.",
    crops: ["Paddy", "Coconut", "Banana", "Oil Palm"], equipmentPriorities: ["Sprayer", "Rotovators", "Weeder", "Wheels"],
  },
  {
    slug: "mummidivaram", name: "Mummidivaram", district: "Dr. B. R. Ambedkar Konaseema", districtSlug: "konaseema",
    summary: "Agricultural machinery guidance for coconut, paddy, banana and plantation farms near Mummidivaram.",
    farmNote: "Plantation access, spray coverage and wet-field suitability are important considerations when selecting equipment locally.",
    crops: ["Coconut", "Paddy", "Banana", "Oil Palm"], equipmentPriorities: ["Sprayer", "Weeder", "Wheels", "Rotovators"],
  },
  {
    slug: "razole", name: "Razole", district: "Dr. B. R. Ambedkar Konaseema", districtSlug: "konaseema",
    summary: "Farm machinery and delivery enquiries for coconut, paddy and banana-growing areas around Razole.",
    farmNote: "Compact, manoeuvrable equipment can support spraying and crop care in plantation rows and smaller field approaches.",
    crops: ["Coconut", "Paddy", "Banana", "Vegetables"], equipmentPriorities: ["Sprayer", "Weeder", "Wheels", "Rotovators"],
  },
  {
    slug: "kothapeta", name: "Kothapeta", district: "Dr. B. R. Ambedkar Konaseema", districtSlug: "konaseema",
    summary: "Agricultural equipment support for paddy, coconut, banana and vegetable farms around Kothapeta.",
    farmNote: "Select equipment based on crop rows, field access, required output and the power source available on your farm.",
    crops: ["Paddy", "Coconut", "Banana", "Vegetables"], equipmentPriorities: ["Sprayer", "Weeder", "Rotovators", "Wheels"],
  },
  {
    slug: "rajamahendravaram", name: "Rajamahendravaram", district: "East Godavari", districtSlug: "east-godavari",
    summary: "Farm machinery pricing and product guidance for paddy, banana, coconut and horticulture farms around Rajamahendravaram.",
    farmNote: "Farmers can compare capacities and tractor compatibility for faster land preparation, spraying and seasonal crop work.",
    crops: ["Paddy", "Banana", "Coconut", "Horticulture"], equipmentPriorities: ["Sprayer", "Rotovators", "Ploughs", "Weeder"],
  },
  {
    slug: "kovvur", name: "Kovvur", district: "East Godavari", districtSlug: "east-godavari",
    summary: "Agricultural equipment enquiries for paddy, banana, maize and horticulture growers around Kovvur.",
    farmNote: "Choose machinery based on local soil, tractor HP, crop type and the operating width needed for your acreage.",
    crops: ["Paddy", "Banana", "Maize", "Horticulture"], equipmentPriorities: ["Sprayer", "Rotovators", "Seed Drilling Equipment", "Ploughs"],
  },
  {
    slug: "nidadavole", name: "Nidadavole", district: "East Godavari", districtSlug: "east-godavari",
    summary: "Farm equipment support for paddy, banana, coconut and maize cultivation in and around Nidadavole.",
    farmNote: "Product guidance considers crop requirements, field conditions, tractor compatibility and current delivery availability.",
    crops: ["Paddy", "Banana", "Coconut", "Maize"], equipmentPriorities: ["Sprayer", "Rotovators", "Weeder", "Ploughs"],
  },
];

export const getWestGodavariLocation = (slug?: string) =>
  westGodavariLocations.find((location) => location.slug === slug);

export const getLocationLanding = (slug?: string, districtSlug?: string) =>
  westGodavariLocations.find((location) => location.slug === slug && (!districtSlug || location.districtSlug === districtSlug));

export const getLocationLandingPath = (location: WestGodavariLocation) =>
  `/andhra-pradesh/${location.districtSlug}/${location.slug}-farm-equipment`;
