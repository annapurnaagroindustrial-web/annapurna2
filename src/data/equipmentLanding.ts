export type EquipmentLanding = {
  slug: string;
  categories: string[];
  title: string;
  heading: string;
  description: string;
  intro: string;
  image: string;
};

export const equipmentLandings: EquipmentLanding[] = [
  {
    slug: "tractor-mounted-sprayers",
    categories: ["Sprayer"],
    title: "Tractor Mounted Sprayers in India | Annapurna Agro",
    heading: "Tractor Mounted Sprayers for Indian Farms",
    description: "Compare tractor mounted agricultural sprayers, tank capacities and field-use features. Enquire about price, subsidy guidance and delivery across India.",
    intro: "Explore tractor mounted sprayers for crop protection and efficient field spraying. Compare tank capacity, operating features and tractor suitability, then contact our team for current price, availability, subsidy guidance and delivery support.",
    image: "/images/categories/sprayers.webp",
  },
  {
    slug: "rotavators",
    categories: ["Rotovators"],
    title: "Rotavator Price & Models in India | Annapurna Agro",
    heading: "Rotavators and Rotary Tillers",
    description: "Explore rotavator models for soil preparation, including blade and side-shift options. Ask for rotavator price, tractor compatibility and delivery in India.",
    intro: "Compare rotavators for seedbed preparation, residue mixing and field tillage. Our range includes multiple blade configurations and side-shift models for different tractors and farming conditions.",
    image: "/images/categories/rotavators.webp",
  },
  {
    slug: "ploughs-and-cultivators",
    categories: ["Ploughs", "Cultivator"],
    title: "Tractor Ploughs & Cultivators in India | Annapurna Agro",
    heading: "Tractor Ploughs and Cultivators",
    description: "Shop tractor ploughs, cultivators and tillage implements for Indian farms. Get product specifications, pricing enquiries and delivery guidance.",
    intro: "Find tractor implements for primary and secondary tillage, including ploughs and cultivators suited to Indian field conditions. Review product details and enquire with your tractor HP and soil requirement.",
    image: "/images/categories/ploughs.webp",
  },
  {
    slug: "seed-drills-threshers-and-weeders",
    categories: ["Seed Drilling Equipment", "Thresher", "Weeder", "Chaff Cutter"],
    title: "Seed Drills, Threshers & Power Weeders | Annapurna Agro",
    heading: "Seed Drills, Multicrop Threshers and Power Weeders",
    description: "Explore seed drills, multicrop threshers, power weeders and chaff cutters for Indian farms. Enquire about specifications, price and availability.",
    intro: "Browse practical equipment for sowing, crop processing, interculture and fodder preparation. Compare seed drills, multicrop threshers, power weeders and chaff cutters in one focused collection.",
    image: "/images/categories/seed-drills.webp",
  },
];

export const getEquipmentLanding = (slug?: string) => equipmentLandings.find((item) => item.slug === slug);
