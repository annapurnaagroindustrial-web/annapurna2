export const andhraPradeshServiceAreas = [
  "Bhimavaram", "Tadepalligudem", "Tanuku", "Palakollu", "Narasapuram", "Eluru", "Chintalapudi", "Dwaraka Tirumala", "Bhimadole", "Unguturu", "Denduluru",
  "Amalapuram", "Mandapeta", "Ramachandrapuram", "Mummidivaram", "Razole", "Kothapeta", "Rajamahendravaram", "Kovvur", "Nidadavole", "Anaparthi", "Rajanagaram",
  "Kakinada", "Peddapuram", "Samalkot", "Pithapuram", "Tuni", "Jaggampeta", "Prathipadu", "Vijayawada", "Jaggayyapeta", "Nandigama", "Mylavaram", "Tiruvuru", "Gampalagudem", "Kanchikacherla",
  "Gudivada", "Vuyyuru", "Pedana", "Avanigadda", "Pamarru", "Kaikalur", "Challapalli", "Movva", "Kankipadu", "Guntur", "Tenali", "Mangalagiri", "Ponnur", "Tadepalle", "Pedakakani", "Prathipadu", "Duggirala", "Pedanandipadu",
  "Narasaraopet", "Sattenapalle", "Chilakaluripet", "Vinukonda", "Piduguralla", "Macherla", "Karempudi", "Dachepalle", "Gurazala", "Rentachintala", "Krosuru", "Bapatla", "Repalle", "Chirala", "Addanki",
  "Ongole", "Kandukur", "Markapur", "Kanigiri", "Darsi", "Chimakurthy", "Tangutur", "Podili", "Giddalur", "Nellore", "Kavali", "Atmakur", "Udayagiri", "Kovur", "Buchireddypalem", "Muthukur",
  "Tirupati", "Gudur", "Sullurpeta", "Naidupeta", "Srikalahasti", "Renigunta", "Vakadu", "Chittoor", "Punganur", "Palamaner", "Nagari", "Kuppam", "Bangarupalem", "Madanapalle", "Rayachoti", "Pileru", "Vayalpadu",
  "Anantapur", "Guntakal", "Tadipatri", "Rayadurg", "Gooty", "Hindupur", "Dharmavaram", "Kadiri", "Puttaparthi", "Kurnool", "Adoni", "Yemmiganur", "Nandyal", "Dhone", "Allagadda", "Atmakur", "Banaganapalle",
  "Kadapa", "Badvel", "Proddatur", "Jammalamadugu", "Mydukur", "Srikakulam", "Palasa", "Ichchapuram", "Amadalavalasa", "Narasannapeta", "Vizianagaram", "Bobbili", "Cheepurupalli", "Gajapathinagaram", "Kothavalasa",
  "Parvathipuram", "Salur", "Palakonda", "Anakapalle", "Narsipatnam", "Chodavaram", "Yelamanchili", "Achutapuram",
];

export const telanganaServiceAreas = [
  "Adilabad", "Boath", "Ichoda", "Utnoor", "Nirmal", "Bhainsa", "Mudhole", "Khanapur", "Asifabad", "Kagaznagar", "Mancherial", "Bellampalli", "Mandamarri", "Chennur",
  "Nizamabad", "Bodhan", "Armoor", "Bheemgal", "Balkonda", "Kamareddy", "Banswada", "Yellareddy", "Jukkal", "Karimnagar", "Huzurabad", "Jammikunta", "Jagtial", "Koratla", "Metpally", "Dharmapuri", "Raikal",
  "Peddapalli", "Manthani", "Sultanabad", "Sircilla", "Vemulawada", "Gambhiraopet", "Siddipet", "Gajwel", "Dubbak", "Husnabad", "Cherial", "Medak", "Sangareddy", "Zaheerabad", "Narayankhed", "Patancheru",
  "Vikarabad", "Tandur", "Kodangal", "Bhongir", "Aler", "Choutuppal", "Pochampally", "Jangaon", "Ghanpur", "Warangal", "Narsampet", "Wardhannapet", "Hanamkonda", "Parkal", "Station Ghanpur",
  "Mahabubabad", "Kesamudram", "Dornakal", "Khammam", "Sathupalli", "Madhira", "Wyra", "Kallur", "Penuballi", "Kothagudem", "Palwancha", "Yellandu", "Manuguru", "Aswaraopeta",
  "Nalgonda", "Miryalaguda", "Nakrekal", "Devarakonda", "Suryapet", "Huzurnagar", "Kodad", "Neredcherla", "Mahabubnagar", "Jadcherla", "Narayanpet", "Makthal", "Gadwal", "Alampur", "Wanaparthy",
  "Nagarkurnool", "Achampet", "Kalwakurthy", "Kollapur",
];

export const allServiceAreas = [
  ...andhraPradeshServiceAreas.map((name) => ({ name, state: "Andhra Pradesh" })),
  ...telanganaServiceAreas.map((name) => ({ name, state: "Telangana" })),
];
