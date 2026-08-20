export type WestGodavariLocation = {
  slug: string;
  name: string;
  district: string;
  districtSlug: string;
  summary: string;
  farmNote: string;
  crops: string[];
  equipmentPriorities: string[];
  state?: "Andhra Pradesh" | "Telangana";
  stateSlug?: "andhra-pradesh" | "telangana";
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

type DistrictGroup = {
  state: "Andhra Pradesh" | "Telangana";
  stateSlug: "andhra-pradesh" | "telangana";
  district: string;
  districtSlug: string;
  names: string[];
  crops: string[];
};

const districtGroups: DistrictGroup[] = [
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "East Godavari", districtSlug: "east-godavari", names: ["Anaparthi", "Rajanagaram"], crops: ["Paddy", "Banana", "Coconut", "Maize"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Kakinada", districtSlug: "kakinada", names: ["Kakinada", "Peddapuram", "Samalkot", "Pithapuram", "Tuni", "Jaggampeta", "Prathipadu"], crops: ["Paddy", "Coconut", "Sugarcane", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "NTR", districtSlug: "ntr", names: ["Vijayawada", "Jaggayyapeta", "Nandigama", "Mylavaram", "Tiruvuru", "Gampalagudem", "Kanchikacherla"], crops: ["Paddy", "Cotton", "Chilli", "Maize"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Krishna", districtSlug: "krishna", names: ["Gudivada", "Vuyyuru", "Pedana", "Avanigadda", "Pamarru", "Kaikalur", "Challapalli", "Movva", "Kankipadu"], crops: ["Paddy", "Sugarcane", "Maize", "Vegetables"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Guntur", districtSlug: "guntur", names: ["Guntur", "Tenali", "Mangalagiri", "Ponnur", "Tadepalle", "Pedakakani", "Prathipadu", "Duggirala", "Pedanandipadu"], crops: ["Chilli", "Cotton", "Paddy", "Tobacco"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Palnadu", districtSlug: "palnadu", names: ["Narasaraopet", "Sattenapalle", "Chilakaluripet", "Vinukonda", "Piduguralla", "Macherla", "Karempudi", "Dachepalle", "Gurazala", "Rentachintala", "Krosuru"], crops: ["Cotton", "Chilli", "Pulses", "Maize"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Bapatla", districtSlug: "bapatla", names: ["Bapatla", "Repalle", "Chirala", "Addanki"], crops: ["Paddy", "Tobacco", "Cotton", "Groundnut"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Prakasam", districtSlug: "prakasam", names: ["Ongole", "Kandukur", "Markapur", "Kanigiri", "Darsi", "Chimakurthy", "Tangutur", "Podili", "Giddalur"], crops: ["Tobacco", "Cotton", "Groundnut", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "SPSR Nellore", districtSlug: "nellore", names: ["Nellore", "Kavali", "Atmakur", "Udayagiri", "Kovur", "Buchireddypalem", "Muthukur"], crops: ["Paddy", "Groundnut", "Sugarcane", "Vegetables"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Tirupati", districtSlug: "tirupati", names: ["Tirupati", "Gudur", "Sullurpeta", "Naidupeta", "Srikalahasti", "Renigunta", "Vakadu"], crops: ["Paddy", "Groundnut", "Sugarcane", "Mango"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Chittoor", districtSlug: "chittoor", names: ["Chittoor", "Punganur", "Palamaner", "Nagari", "Kuppam", "Bangarupalem"], crops: ["Groundnut", "Mango", "Tomato", "Millets"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Annamayya", districtSlug: "annamayya", names: ["Madanapalle", "Rayachoti", "Pileru", "Vayalpadu"], crops: ["Groundnut", "Tomato", "Millets", "Mango"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Anantapur", districtSlug: "anantapur", names: ["Anantapur", "Guntakal", "Tadipatri", "Rayadurg", "Gooty"], crops: ["Groundnut", "Millets", "Cotton", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Sri Sathya Sai", districtSlug: "sri-sathya-sai", names: ["Hindupur", "Dharmavaram", "Kadiri", "Puttaparthi"], crops: ["Groundnut", "Millets", "Mulberry", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Kurnool", districtSlug: "kurnool", names: ["Kurnool", "Adoni", "Yemmiganur"], crops: ["Cotton", "Groundnut", "Paddy", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Nandyal", districtSlug: "nandyal", names: ["Nandyal", "Dhone", "Allagadda", "Atmakur", "Banaganapalle"], crops: ["Paddy", "Cotton", "Maize", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "YSR Kadapa", districtSlug: "kadapa", names: ["Kadapa", "Badvel", "Proddatur", "Jammalamadugu", "Mydukur"], crops: ["Groundnut", "Cotton", "Sunflower", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Srikakulam", districtSlug: "srikakulam", names: ["Srikakulam", "Palasa", "Ichchapuram", "Amadalavalasa", "Narasannapeta"], crops: ["Paddy", "Cashew", "Coconut", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Vizianagaram", districtSlug: "vizianagaram", names: ["Vizianagaram", "Bobbili", "Cheepurupalli", "Gajapathinagaram", "Kothavalasa"], crops: ["Paddy", "Maize", "Cashew", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Parvathipuram Manyam", districtSlug: "parvathipuram-manyam", names: ["Parvathipuram", "Salur", "Palakonda"], crops: ["Paddy", "Maize", "Millets", "Pulses"] },
  { state: "Andhra Pradesh", stateSlug: "andhra-pradesh", district: "Anakapalli", districtSlug: "anakapalli", names: ["Anakapalle", "Narsipatnam", "Chodavaram", "Yelamanchili", "Achutapuram"], crops: ["Sugarcane", "Paddy", "Cashew", "Groundnut"] },
  { state: "Telangana", stateSlug: "telangana", district: "Adilabad", districtSlug: "adilabad", names: ["Adilabad", "Boath", "Ichoda", "Utnoor"], crops: ["Cotton", "Soybean", "Pulses", "Maize"] },
  { state: "Telangana", stateSlug: "telangana", district: "Nirmal", districtSlug: "nirmal", names: ["Nirmal", "Bhainsa", "Mudhole", "Khanapur"], crops: ["Paddy", "Cotton", "Soybean", "Maize"] },
  { state: "Telangana", stateSlug: "telangana", district: "Kumuram Bheem Asifabad", districtSlug: "asifabad", names: ["Asifabad", "Kagaznagar"], crops: ["Cotton", "Soybean", "Pulses", "Maize"] },
  { state: "Telangana", stateSlug: "telangana", district: "Mancherial", districtSlug: "mancherial", names: ["Mancherial", "Bellampalli", "Mandamarri", "Chennur"], crops: ["Paddy", "Cotton", "Maize", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Nizamabad", districtSlug: "nizamabad", names: ["Nizamabad", "Bodhan", "Armoor", "Bheemgal", "Balkonda"], crops: ["Paddy", "Turmeric", "Maize", "Soybean"] },
  { state: "Telangana", stateSlug: "telangana", district: "Kamareddy", districtSlug: "kamareddy", names: ["Kamareddy", "Banswada", "Yellareddy", "Jukkal"], crops: ["Paddy", "Sugarcane", "Maize", "Soybean"] },
  { state: "Telangana", stateSlug: "telangana", district: "Karimnagar", districtSlug: "karimnagar", names: ["Karimnagar", "Huzurabad", "Jammikunta"], crops: ["Paddy", "Cotton", "Maize", "Chilli"] },
  { state: "Telangana", stateSlug: "telangana", district: "Jagtial", districtSlug: "jagtial", names: ["Jagtial", "Koratla", "Metpally", "Dharmapuri", "Raikal"], crops: ["Paddy", "Maize", "Turmeric", "Cotton"] },
  { state: "Telangana", stateSlug: "telangana", district: "Peddapalli", districtSlug: "peddapalli", names: ["Peddapalli", "Manthani", "Sultanabad"], crops: ["Paddy", "Cotton", "Maize", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Rajanna Sircilla", districtSlug: "rajanna-sircilla", names: ["Sircilla", "Vemulawada", "Gambhiraopet"], crops: ["Paddy", "Cotton", "Maize", "Vegetables"] },
  { state: "Telangana", stateSlug: "telangana", district: "Siddipet", districtSlug: "siddipet", names: ["Siddipet", "Gajwel", "Dubbak", "Husnabad", "Cherial"], crops: ["Paddy", "Cotton", "Maize", "Vegetables"] },
  { state: "Telangana", stateSlug: "telangana", district: "Medak", districtSlug: "medak", names: ["Medak"], crops: ["Paddy", "Cotton", "Maize", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Sangareddy", districtSlug: "sangareddy", names: ["Sangareddy", "Zaheerabad", "Narayankhed", "Patancheru"], crops: ["Sugarcane", "Maize", "Pulses", "Vegetables"] },
  { state: "Telangana", stateSlug: "telangana", district: "Vikarabad", districtSlug: "vikarabad", names: ["Vikarabad", "Tandur", "Kodangal"], crops: ["Cotton", "Maize", "Pulses", "Vegetables"] },
  { state: "Telangana", stateSlug: "telangana", district: "Yadadri Bhuvanagiri", districtSlug: "yadadri-bhuvanagiri", names: ["Bhongir", "Aler", "Choutuppal", "Pochampally"], crops: ["Paddy", "Cotton", "Vegetables", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Jangaon", districtSlug: "jangaon", names: ["Jangaon", "Ghanpur", "Station Ghanpur"], crops: ["Paddy", "Cotton", "Maize", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Warangal", districtSlug: "warangal", names: ["Warangal", "Narsampet", "Wardhannapet", "Parkal"], crops: ["Cotton", "Paddy", "Chilli", "Maize"] },
  { state: "Telangana", stateSlug: "telangana", district: "Hanamkonda", districtSlug: "hanamkonda", names: ["Hanamkonda"], crops: ["Paddy", "Cotton", "Vegetables", "Maize"] },
  { state: "Telangana", stateSlug: "telangana", district: "Mahabubabad", districtSlug: "mahabubabad", names: ["Mahabubabad", "Kesamudram", "Dornakal"], crops: ["Cotton", "Paddy", "Chilli", "Maize"] },
  { state: "Telangana", stateSlug: "telangana", district: "Khammam", districtSlug: "khammam", names: ["Khammam", "Sathupalli", "Madhira", "Wyra", "Kallur", "Penuballi"], crops: ["Cotton", "Chilli", "Paddy", "Maize"] },
  { state: "Telangana", stateSlug: "telangana", district: "Bhadradri Kothagudem", districtSlug: "bhadradri-kothagudem", names: ["Kothagudem", "Palwancha", "Yellandu", "Manuguru", "Aswaraopeta"], crops: ["Paddy", "Cotton", "Maize", "Oil Palm"] },
  { state: "Telangana", stateSlug: "telangana", district: "Nalgonda", districtSlug: "nalgonda", names: ["Nalgonda", "Miryalaguda", "Nakrekal", "Devarakonda"], crops: ["Paddy", "Cotton", "Chilli", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Suryapet", districtSlug: "suryapet", names: ["Suryapet", "Huzurnagar", "Kodad", "Neredcherla"], crops: ["Paddy", "Cotton", "Chilli", "Maize"] },
  { state: "Telangana", stateSlug: "telangana", district: "Mahabubnagar", districtSlug: "mahabubnagar", names: ["Mahabubnagar", "Jadcherla"], crops: ["Groundnut", "Cotton", "Maize", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Narayanpet", districtSlug: "narayanpet", names: ["Narayanpet", "Makthal"], crops: ["Cotton", "Groundnut", "Pulses", "Millets"] },
  { state: "Telangana", stateSlug: "telangana", district: "Jogulamba Gadwal", districtSlug: "jogulamba-gadwal", names: ["Gadwal", "Alampur"], crops: ["Cotton", "Groundnut", "Chilli", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Wanaparthy", districtSlug: "wanaparthy", names: ["Wanaparthy"], crops: ["Groundnut", "Paddy", "Maize", "Pulses"] },
  { state: "Telangana", stateSlug: "telangana", district: "Nagarkurnool", districtSlug: "nagarkurnool", names: ["Nagarkurnool", "Achampet", "Kalwakurthy", "Kollapur"], crops: ["Groundnut", "Cotton", "Paddy", "Pulses"] },
];

const toLocationSlug = (name: string) => name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const generatedLocationLandings: WestGodavariLocation[] = districtGroups.flatMap((group) =>
  group.names.map((name) => ({
    slug: toLocationSlug(name), name, district: group.district, districtSlug: group.districtSlug,
    state: group.state, stateSlug: group.stateSlug,
    summary: `Agricultural equipment, farm machinery price enquiries and delivery guidance for farmers in ${name}, ${group.district}.`,
    farmNote: `Farmers around ${name} can compare machinery by crop, acreage, tractor HP, field condition and seasonal operating requirements.`,
    crops: group.crops,
    equipmentPriorities: ["Sprayer", "Rotovators", "Weeder", "Ploughs"],
  }))
);

export const allLocationLandings: WestGodavariLocation[] = [
  ...westGodavariLocations.map((location) => ({ ...location, state: "Andhra Pradesh" as const, stateSlug: "andhra-pradesh" as const })),
  ...generatedLocationLandings.filter((generated) => !westGodavariLocations.some((existing) => existing.slug === generated.slug)),
];

export const getLocationLanding = (slug?: string, districtSlug?: string) =>
  allLocationLandings.find((location) => location.slug === slug && (!districtSlug || location.districtSlug === districtSlug));

export const getLocationLandingPath = (location: WestGodavariLocation) =>
  `/${location.stateSlug || "andhra-pradesh"}/${location.districtSlug}/${location.slug}-farm-equipment`;
