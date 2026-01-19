




const mainCategories = [
      { id: "all", en: "All", si: "සියල්ල" },
      { id: "alkali-metal", en: "Alkali Metal", si: "ක්ෂාර ලෝහ" },
      { id: "alkaline-earth-metal", en: "Alkaline Earth Metal", si: "ක්ෂාරීය පාංශු ලෝහ" },
      { id: "transition-metal", en: "Transition Metal", si: "ආන්තරික ලෝහ" },
      { id: "post-transition-metal", en: "Post-transition Metal", si: "පශ්චාත් ආන්තරික ලෝහ" },
      { id: "metalloid", en: "Metalloid", si: "ලෝහාලෝහ " },
      { id: "nonmetal", en: "Nonmetal", si: "අලෝහ" },
      { id: "halogen", en: "Halogen", si: "හැලෝජන්" },
      { id: "noble-gas", en: "Noble Gas", si: "උච්ච වායු" },
      { id: "lanthanide", en: "Lanthanide", si: "ලැන්තනයිඩ" },
      { id: "actinide", en: "Actinide", si: "ඇක්ටිනයිඩ" },
      { id: "reactive-nonmetal", en: "Reactive Nonmetal", si: "ප්‍රතික්‍රියශීලි  අලෝහ" },
    ];

    // Elements (your original list preserved) - first 20 enriched with additional fields:
const elements = [
  { atomicNumber:1, symbol:"H", name:{en:"Hydrogen",si:"හයිඩ්‍රජන් "}, weight:"1.008", category:"reactive-nonmetal", period:1, group:1, meltingPoint:-259.14, boilingPoint:-252.87,
    electronConfig: "1s1", shells: [1], discovery: "1766 (Henry Cavendish)", ionization: 13.5984,
    uses:{ en: ["Fuel (H₂)","Ammonia production (Haber)","Hydrogenation (industry)"], si: ["ඉන්ධන (H₂)","අමෝනියා උත්පාදනය","හයිඩ්රජනීකරණය"] }
  },
  { atomicNumber:2, symbol:"He", name:{en:"Helium",si:"හිලියම් "}, weight:"4.0026", category:"noble-gas", period:1, group:18, meltingPoint:-272.2, boilingPoint:-268.93,
    electronConfig: "1s2", shells: [2], discovery: "1895 (Sir William Ramsay)", ionization: 24.5874,
    uses:{ en: ["Cryogenics (supercooling)","Balloons & airships","MRI cooling"], si: ["ක්‍රයෝජෙනිකස්","බැලූන්/ගුවන් යාත්‍රා","MRI ශීතකරණය"] }
  },
  { atomicNumber:3, symbol:"Li", name:{en:"Lithium",si:"ලිතියම්"}, weight:"6.94", category:"alkali-metal", period:2, group:1, meltingPoint:180.5, boilingPoint:1342,
    electronConfig: "[He] 2s1", shells: [2,1], discovery: "1817 (Johan Arfvedson)", ionization: 5.3917,
    uses:{ en: ["Rechargeable batteries (Li-ion)","Light alloys","Psychiatric meds (Li salts)"], si: ["නවීන බැටරි (Li-ion)","බර අඩු මিশ‍්‍ර ලෝහ","මානසික ඖෂධ (Li ලවණ)"] }
  },
  { atomicNumber:4, symbol:"Be", name:{en:"Beryllium",si:"බෙරලියම්"}, weight:"9.0122", category:"alkaline-earth-metal", period:2, group:2, meltingPoint:1287, boilingPoint:2470,
    electronConfig: "[He] 2s2", shells: [2,2], discovery: "1798 (Vauquelin isolated)", ionization: 9.3227,
    uses:{ en: ["Aerospace structural alloys","X-ray windows","High-speed tools"], si: ["අභ්‍යාවකාශ මিশ‍්‍ර","X-රේ කවුළුව","වේගවත් මෙවලම්"] }
  },
  { atomicNumber:5, symbol:"B", name:{en:"Boron",si:"බෝරොන්"}, weight:"10.81", category:"metalloid", period:2, group:13, meltingPoint:2076, boilingPoint:3927,
    electronConfig: "[He] 2s2 2p1", shells: [2,3], discovery: "Ancient (isolated 1808, Gay-Lussac & Thénard)", ionization: 8.2980,
    uses:{ en: ["Borosilicate glass","Detergents & bleaches","Semiconductors/Neodymium magnets (compounds)"], si: ["බොරෝසිලිකේට් වීදුරු","ඩීටර්ජන්ට්/බ්ලීච්","සේමිගණක/නීයෝඩිමියම් චුම්බක ( සංයෝග)"] }
  },
  { atomicNumber:6, symbol:"C", name:{en:"Carbon",si:"කාබන්"}, weight:"12.011", category:"nonmetal", period:2, group:14, meltingPoint:3550, boilingPoint:4827,
    electronConfig: "[He] 2s2 2p2", shells: [2,4], discovery: "Ancient", ionization: 11.2603,
    uses:{ en: ["Organic chemistry backbone","Steel (carbon content)","Carbon fibers & composites"], si: ["සංයුක්ත රසායනයේ මූලිකයා","ස්ටීල් (කාබන් අඩංගු)","කාබන් ෆයිබර් හා සංයෝග"] }
  },
  { atomicNumber:7, symbol:"N", name:{en:"Nitrogen",si:"නයිට්‍රජන්"}, weight:"14.007", category:"reactive-nonmetal", period:2, group:15, meltingPoint:-210.1, boilingPoint:-195.8,
    electronConfig: "[He] 2s2 2p3", shells: [2,5], discovery: "1772 (Daniel Rutherford)", ionization: 14.5341,
    uses:{ en: ["Fertilizers (as ammonia)","Cryogenics (liquid N₂)","Inert atmospheres"], si: ["ආදාන (අමෝනියාලය වශයෙන්)","ක්‍රයෝජෙනිකස් (තරලා N₂)","අවිශ්කාරක වාතාවරණ"] }
  },
  { atomicNumber:8, symbol:"O", name:{en:"Oxygen",si:"ඔක්සිජන්"}, weight:"15.999", category:"reactive-nonmetal", period:2, group:16, meltingPoint:-218.79, boilingPoint:-182.96,
    electronConfig: "[He] 2s2 2p4", shells: [2,6], discovery: "1774 (Priestley & Scheele)", ionization: 13.6181,
    uses:{ en: ["Respiration (medical)","Steelmaking (oxidizer)","Oxidizers in rockets"], si: ["සුසාන (වෛද්‍ය)","ස්ටීල් නිෂ්පාදනය","රොකට් ඔක්සිඩයිසර්"] }
  },
  { atomicNumber:9, symbol:"F", name:{en:"Fluorine",si:"ෆ්ලුරින්"}, weight:"18.998", category:"halogen", period:2, group:17, meltingPoint:-219.67, boilingPoint:-188.11,
    electronConfig: "[He] 2s2 2p5", shells: [2,7], discovery: "1886 (Henri Moissan isolated)", ionization: 17.4228,
    uses:{ en: ["Fluoride in toothpaste & water","Refrigerants (compounds)","Teflon (PTFE) production"], si: ["ටූත්පේස්/ජලයේ ෆ්ලුරයිඩ්","රෙෆ්‍රිජරන්ට් (සංයෝග)","ටෙෆ්ලොන් නිෂ්පාදනය"] }
  },
  { atomicNumber:10, symbol:"Ne", name:{en:"Neon",si:"නියෝන්"}, weight:"20.180", category:"noble-gas", period:2, group:18, meltingPoint:-248.59, boilingPoint:-246.08,
    electronConfig: "[He] 2s2 2p6", shells: [2,8], discovery: "1898 (Ramsay & Travers)", ionization: 21.5645,
    uses:{ en: ["Lighting & signage","High-voltage indicators","Lasers (gas mixtures)"], si: ["ලයිට්/සඳහන","අධි වෝල්ටීයතා දර්ශකයක් ලෙස ","ලේසර් (ගිස් මිශ්‍රණ)"] }
  },

  // 11..20 (unchanged, keep detailed)
  { atomicNumber:11, symbol:"Na", name:{en:"Sodium",si:"සෝඩියම්"}, weight:"22.990", category:"alkali-metal", period:3, group:1, meltingPoint:97.72, boilingPoint:883,
    electronConfig: "[Ne] 3s1", shells: [2,8,1], discovery: "1807 (Humphry Davy)", ionization: 5.1391,
    uses:{ en: ["Table salt (NaCl) derived uses","Chemical feedstock","Street de-icing"], si: ["ලුණු (NaCl) හා භාවිත","රසායන බහාර","වීදුරු පිහිටුම"] }
  },
  { atomicNumber:12, symbol:"Mg", name:{en:"Magnesium",si:"මැග්නීසියම්"}, weight:"24.305", category:"alkaline-earth-metal", period:3, group:2, meltingPoint:650, boilingPoint:1090,
    electronConfig: "[Ne] 3s2", shells: [2,8,2], discovery: "1755 (Joseph Black described)", ionization: 7.6462,
    uses:{ en: ["Light alloys (aircraft)","Fireworks & flares","Supplements (Mg)"], si: ["ගේය මශ‍්‍ර (ගුවන් යානා)","ගිනි පැට්ටි/ලාම්පු","ආහාර සම්පුර්ණක (Mg)"] }
  },
  { atomicNumber:13, symbol:"Al", name:{en:"Aluminium",si:"ඇලුමිනියම්"}, weight:"26.982", category:"post-transition-metal", period:3, group:13, meltingPoint:660.3, boilingPoint:2470,
    electronConfig: "[Ne] 3s2 3p1", shells: [2,8,3], discovery: "1825 (Wöhler isolated)", ionization: 5.9858,
    uses:{ en: ["Cans & packaging","Aerospace alloys","Conductive wiring (some)"], si: ["ලෝහ කෑන් සහ භාජන ","අභ්‍යාවකාශ මශ්‍ර"," විදුලි රැහැන් (සමහරක් )"] }
  },
  { atomicNumber:14, symbol:"Si", name:{en:"Silicon",si:"සිලිකන්"}, weight:"28.085", category:"metalloid", period:3, group:14, meltingPoint:1414, boilingPoint:2900,
    electronConfig: "[Ne] 3s2 3p2", shells: [2,8,4], discovery: "1823 (Berzelius isolated)", ionization: 8.1517,
    uses:{ en: ["Semiconductors (chips)","Glass & silicones","Alloys & solar cells"], si: ["අර්ධ සන්නායක(චිප්)","විදුරු & සිලිකෝන්","සූර බල කොටස්"] }
  },
  { atomicNumber:15, symbol:"P", name:{en:"Phosphorus",si:"ෆොස්ෆරස්"}, weight:"30.974", category:"nonmetal", period:3, group:15, meltingPoint:44.1, boilingPoint:280.5,
    electronConfig: "[Ne] 3s2 3p3", shells: [2,8,5], discovery: "1669 (Hennig Brand)", ionization: 10.4867,
    uses:{ en: ["Fertilizers (phosphates)","Matches & pyrotechnics","Detergents"], si: ["ආදාන (ෆොස්ෆේට්)","ගිණිකූරු සහ ගිණිකෙලි","රෙදිසෝදන කුඩු"] }
  },
  { atomicNumber:16, symbol:"S", name:{en:"Sulfur",si:"සල්ෆර්"}, weight:"32.06", category:"nonmetal", period:3, group:16, meltingPoint:115.21, boilingPoint:444.6,
    electronConfig: "[Ne] 3s2 3p4", shells: [2,8,6], discovery: "Ancient", ionization: 10.36,
    uses:{ en: ["Sulfuric acid (industry)","Fertilizers","Vulcanization of rubber"], si: ["සල්ෆුරික් අම්ල","ආදාන","රබර් වල්කනයිසින්"] }
  },
  { atomicNumber:17, symbol:"Cl", name:{en:"Chlorine",si:"ක්ලෝරින්"}, weight:"35.45", category:"halogen", period:3, group:17, meltingPoint:-101.5, boilingPoint:-34.04,
    electronConfig: "[Ne] 3s2 3p5", shells: [2,8,7], discovery: "1774 (Scheele)", ionization: 12.9676,
    uses:{ en: ["Water disinfection","PVC production","Bleach (NaOCl)"], si: ["ජල විනිශ්චය","PVC නිෂ්පාදනය","බ්ලීච් (NaOCl)"] }
  },
  { atomicNumber:18, symbol:"Ar", name:{en:"Argon",si:"අර්ගොන්"}, weight:"39.948", category:"noble-gas", period:3, group:18, meltingPoint:-189.34, boilingPoint:-185.7,
    electronConfig: "[Ne] 3s2 3p6", shells: [2,8,8], discovery: "1894 (Ramsay & Rayleigh)", ionization: 15.7596,
    uses:{ en: ["Inert gas for welding","Lighting & bulbs","Preservation (museum cases)"], si: ["වැල්ඩින්ග් සඳහා අවිශ්කාරක වාතාවරණ","ලයිට් බල්බ","සුරක්ෂිත (සඟරාව)"] }
  },
  { atomicNumber:19, symbol:"K", name:{en:"Potassium",si:"පොටෑසියම්"}, weight:"39.098", category:"alkali-metal", period:4, group:1, meltingPoint:63.5, boilingPoint:759,
    electronConfig: "[Ar] 4s1", shells: [2,8,8,1], discovery: "1807 (Humphry Davy)", ionization: 4.3407,
    uses:{ en: ["Fertilizers (K salts)","Soap & detergents","Food industry salts"], si: ["පොහොර  (K ලවණ)","සබන් සහ රෙදිසෝදන කුඩු ","ආහාර කර්මාන්තයේ ලුණු"] }
  },
  { atomicNumber:20, symbol:"Ca", name:{en:"Calcium",si:"කැල්සියම්"}, weight:"40.078", category:"alkaline-earth-metal", period:4, group:2, meltingPoint:842, boilingPoint:1484,
    electronConfig: "[Ar] 4s2", shells: [2,8,8,2], discovery: "Ancient (isolated 1808, Davy)", ionization: 6.1132,
    uses:{ en: ["Bones & teeth (biological)","Cement & lime","Metallurgical fluxes"], si: ["අස්ථි සහ දත්","සිමෙන්තු/ලයිම්","ඇලෝ නිල ද්‍රව්‍ය"] }
  },

  /* -------------- Enriched elements 21..118 -------------- */

  { atomicNumber:21, symbol:"Sc", name:{en:"Scandium",si:"ස්කෑන්ඩියම්"}, weight:"44.956", category:"transition-metal", period:4, group:3, meltingPoint:1541, boilingPoint:2836,
    electronConfig: "[Ar] 3d1 4s2", shells: [2,8,9,2], discovery: "1879 (Nilson)", uses:{ en:["Alloys (aerospace)","Lighting (metal-halide lamps)"], si:["මශ්‍ර (අභ්‍යාවකාශ)","ලයිට් (මැටල්-හැලයිඩ්)"] }
  },
  { atomicNumber:22, symbol:"Ti", name:{en:"Titanium",si:"ටයිටේනියම්"}, weight:"47.867", category:"transition-metal", period:4, group:4, meltingPoint:1668, boilingPoint:3287,
    electronConfig: "[Ar] 3d2 4s2", shells: [2,8,10,2], discovery: "1791 (Wohler isolated 1825)", uses:{ en:["Aircraft & medical implants","Alloys (strong, light)"], si:["ගුවන් යානා හා වෛද්‍ය ආස්ථි","බලවත්, සුලഭ මශ්‍ර"] }
  },
  { atomicNumber:23, symbol:"V", name:{en:"Vanadium",si:"වැනෙඩියම්"}, weight:"50.942", category:"transition-metal", period:4, group:5, meltingPoint:1910, boilingPoint:3407,
    electronConfig: "[Ar] 3d3 4s2", shells: [2,8,11,2], discovery: "1801 (Del Río)", uses:{ en:["Steel alloys (strengthening)","Catalysts"], si:["ස්ටීල් මශ්‍ර","ප්‍රතික්‍රියාකාරක"] }
  },
  { atomicNumber:24, symbol:"Cr", name:{en:"Chromium",si:"ක්රොමියම්"}, weight:"51.996", category:"transition-metal", period:4, group:6, meltingPoint:1907, boilingPoint:2671,
    electronConfig: "[Ar] 3d5 4s1", shells: [2,8,13,1], discovery: "1797 (Louis Nicolas Vauquelin)", uses:{ en:["Stainless steel plating","Electroplating","Pigments"], si:["ස්ටේන්ලස් ස්ටීල් පෙත","විද්‍යුත් පෙත්","රංග"] }
  },
  { atomicNumber:25, symbol:"Mn", name:{en:"Manganese",si:"මැන්ගනීස් "}, weight:"54.938", category:"transition-metal", period:4, group:7, meltingPoint:1246, boilingPoint:2095,
    electronConfig: "[Ar] 3d5 4s2", shells: [2,8,13,2], discovery: "Ancient (isolated 1774)", uses:{ en:["Steel making (deoxidizer)","Batteries (some chemistries)"], si:["ස්ටීල් නිෂ්පාදනය","බැටරි (කිසිවිටෙක)"] }
  },
  { atomicNumber:26, symbol:"Fe", name:{en:"Iron",si:"යකඩ "}, weight:"55.845", category:"transition-metal", period:4, group:8, meltingPoint:1538, boilingPoint:2862,
    electronConfig: "[Ar] 3d6 4s2", shells: [2,8,14,2], discovery: "Ancient", uses:{ en:["Construction & tools","Steel production","Magnetic materials"], si:["ඉදිකිරීම් හා මෙවලම්","ස්ටීල් නිෂ්පාදනය","චුම්බක ද්‍රව්‍ය"] }
  },
  { atomicNumber:27, symbol:"Co", name:{en:"Cobalt",si:"කෝබෝල්ට්"}, weight:"58.933", category:"transition-metal", period:4, group:9, meltingPoint:1495, boilingPoint:3200,
    electronConfig: "[Ar] 3d7 4s2", shells: [2,8,15,2], discovery: "Ancient (isolated 1735)", uses:{ en:["Batteries & superalloys","Catalysts","Blue pigments"], si:["බැටරි හා සුපර්මශ්‍ර","ප්‍රතික්‍රියාකාරක","නිල් රංඟ"] }
  },
  { atomicNumber:28, symbol:"Ni", name:{en:"Nickel",si:"නිකල්"}, weight:"58.693", category:"transition-metal", period:4, group:10, meltingPoint:1455, boilingPoint:2913,
    electronConfig: "[Ar] 3d8 4s2", shells: [2,8,16,2], discovery: "1751 (Cronstedt)", uses:{ en:["Stainless steel alloys","Batteries (Ni-Cd, NiMH)","Catalysts"], si:["ස්ටේන්ලස් ස්ටීල්","බැටරි","ප්‍රතික්‍රියාකාරක"] }
  },
  { atomicNumber:29, symbol:"Cu", name:{en:"Copper",si:"කොපර්"}, weight:"63.546", category:"transition-metal", period:4, group:11, meltingPoint:1084.62, boilingPoint:2562,
    electronConfig: "[Ar] 3d10 4s1", shells: [2,8,18,1], discovery: "Ancient", uses:{ en:["Electrical wiring","Plumbing","Alloys (bronze, brass)"], si:["විදුලි වයර්","නලවල්","මශ්‍ර (බ්‍රෝන්ස්, බ්‍රාස්)"] }
  },
  { atomicNumber:30, symbol:"Zn", name:{en:"Zinc",si:"සින්ක් "}, weight:"65.38", category:"transition-metal", period:4, group:12, meltingPoint:419.53, boilingPoint:907,
    electronConfig: "[Ar] 3d10 4s2", shells: [2,8,18,2], discovery: "Ancient", uses:{ en:["Galvanizing steel","Alloys (brass)","Die-casting"], si:["ස්ටීල් ගැල්වනික්","බ්‍රාස්","ඩයි-කාස්ටිං"] }
  },
  { atomicNumber:31, symbol:"Ga", name:{en:"Gallium",si:"ගැලියම්"}, weight:"69.723", category:"post-transition-metal", period:4, group:13, meltingPoint:29.76, boilingPoint:2403,
    electronConfig: "[Ar] 3d10 4s2 4p1", shells: [2,8,18,3], discovery: "1875 (Paul-Émile Lecoq de Boisbaudran)", uses:{ en:["Semiconductors (GaAs)","Thermometers (low-melt)"], si:["අර්ධ සන්නායක (GaAs)","තැන්පතු තාපමාපක"] }
  },
  { atomicNumber:32, symbol:"Ge", name:{en:"Germanium",si:"ජර්මනියම්"}, weight:"72.630", category:"metalloid", period:4, group:14, meltingPoint:937.4, boilingPoint:2833,
    electronConfig: "[Ar] 3d10 4s2 4p2", shells: [2,8,18,4], discovery: "1886 (Clemens Winkler)", uses:{ en:["Semiconductors","Optics (IR)"], si:["අර්ධ සන්නායක","ඔප්ටික්ස් (IR)"] }
  },
  { atomicNumber:33, symbol:"As", name:{en:"Arsenic",si:"ආර්සෙනික්"}, weight:"74.922", category:"metalloid", period:4, group:15, meltingPoint:817, boilingPoint:614,
    electronConfig: "[Ar] 3d10 4s2 4p3", shells: [2,8,18,5], discovery: "Ancient", uses:{ en:["Alloys, semiconductors (compounds)","Pesticides (historical)"], si:["මශ්‍ර, අර්ධ සන්නායක(චිප්)(සංයෝග)","ස්ථායික රසායන (ඉතිහාස)"] }
  },
  { atomicNumber:34, symbol:"Se", name:{en:"Selenium",si:"සේලිනියම්"}, weight:"78.971", category:"nonmetal", period:4, group:16, meltingPoint:217, boilingPoint:685,
    electronConfig: "[Ar] 3d10 4s2 4p4", shells: [2,8,18,6], discovery: "1817 (Berzelius)", uses:{ en:["Photocells & glass decolorizers","Alloys"], si:["ඇඳුම් කාමර හා වීදුරු","මශ්‍ර"] }
  },
  { atomicNumber:35, symbol:"Br", name:{en:"Bromine",si:"බ්‍රෝමින්"}, weight:"79.904", category:"halogen", period:4, group:17, meltingPoint:-7.2, boilingPoint:58.8,
    electronConfig: "[Ar] 3d10 4s2 4p5", shells: [2,8,18,7], discovery: "1826 (Balard)", uses:{ en:["Flame retardants (compounds)","Pesticides (compounds)"], si:["ගිනි-වර්ධක (සංයෝග)","කෘෂිකාර්මික රසායන"] }
  },
  { atomicNumber:36, symbol:"Kr", name:{en:"Krypton",si:"ක්‍රිප්ටෝන්"}, weight:"83.798", category:"noble-gas", period:4, group:18, meltingPoint:-157.37, boilingPoint:-153.22,
    electronConfig: "[Ar] 3d10 4s2 4p6", shells: [2,8,18,8], discovery: "1898 (Ramsay & Travers)", uses:{ en:["Lighting (krypton lamps)","Lasers (gas mixtures)"], si:["ලයිට් (ක්‍රිප්ටන් බල්බ)","ලේසර් (ගිස්)"] }
  },
  { atomicNumber:37, symbol:"Rb", name:{en:"Rubidium",si:"රුබිඩියම්"}, weight:"85.468", category:"alkali-metal", period:5, group:1, meltingPoint:39.3, boilingPoint:688,
    electronConfig: "[Kr] 5s1", shells: [2,8,18,8,1], discovery: "1861 (Bunsen & Kirchhoff)", uses:{ en:["Research (atomic clocks)","Specialty glasses"], si:["ගවේෂණ (පරමාණු පැය ගණන)","විශේෂ වීදුරු"] }
  },
  { atomicNumber:38, symbol:"Sr", name:{en:"Strontium",si:"ස්ට්රෝන්ටියම්"}, weight:"87.62", category:"alkaline-earth-metal", period:5, group:2, meltingPoint:777, boilingPoint:1382,
    electronConfig: "[Kr] 5s2", shells: [2,8,18,8,2], discovery: "1790 (Humphry Davy isolated 1808)", uses:{ en:["Pyrotechnics (red color)","Ferrite magnets, ceramics"], si:["රෝපන (රතු වර්ණ)","සෙරැමික්"] }
  },
  { atomicNumber:39, symbol:"Y", name:{en:"Yttrium",si:"යිට්රියම්"}, weight:"88.906", category:"transition-metal", period:5, group:3, meltingPoint:1526, boilingPoint:3338,
    electronConfig: "[Kr] 4d1 5s2", shells: [2,8,18,9,2], discovery: "1794 (Gadolin)", uses:{ en:["LED phosphors","Alloys for superconductors"], si:["LED ෆොස්ෆර්","සුපිරිසන්නායක  මශ්‍ර"] }
  },
  { atomicNumber:40, symbol:"Zr", name:{en:"Zirconium",si:"සිර්කෝනියම්"}, weight:"91.224", category:"transition-metal", period:5, group:4, meltingPoint:1855, boilingPoint:4409,
    electronConfig: "[Kr] 4d2 5s2", shells: [2,8,18,10,2], discovery: "1789 (Klaproth isolated 1824)", uses:{ en:["Nuclear cladding (Zr alloys)","Ceramics"], si:["න්‍යෂ්ටික ආවරණයට ","සෙරැමික්"] }
  },
  { atomicNumber:41, symbol:"Nb", name:{en:"Niobium",si:"නියොබියම්"}, weight:"92.906", category:"transition-metal", period:5, group:5, meltingPoint:2477, boilingPoint:4744,
    electronConfig: "[Kr] 4d4 5s1", shells: [2,8,18,13,1], discovery: "1801 (Hatchett named 1802)", uses:{ en:["Superalloys (jet engines)","Superconductors"], si:["සුපර්මශ්‍ර","සුපිරිසන්නායක "] }
  },
  { atomicNumber:42, symbol:"Mo", name:{en:"Molybdenum",si:"මොලිබ්ඩිනම්"}, weight:"95.95", category:"transition-metal", period:5, group:6, meltingPoint:2623, boilingPoint:4639,
    electronConfig: "[Kr] 4d5 5s1", shells: [2,8,18,13,1], discovery: "1778 (Carl Wilhelm Scheele isolated 1781)", uses:{ en:["Steel strengthening","Catalysts"], si:["ස්ටීල් ශක්තිකරණය","ප්‍රතික්‍රියාකාරක"] }
  },
  { atomicNumber:43, symbol:"Tc", name:{en:"Technetium",si:"ටෙක්නීසියම්"}, weight:"98", category:"transition-metal", period:5, group:7, meltingPoint:2157, boilingPoint:4265,
    electronConfig: "[Kr] 4d5 5s2", shells: [2,8,18,13,2], discovery: "1937 (Segrè & Perrier)", uses:{ en:["Medical radiopharmaceuticals (99mTc)","Research"], si:["චිකිත්සා රේඩියෝ-බෙහෙත් (99mTc)","ගවේෂණ"] }
  },
  { atomicNumber:44, symbol:"Ru", name:{en:"Ruthenium",si:"රුතේනියම්"}, weight:"101.07", category:"transition-metal", period:5, group:8, meltingPoint:2334, boilingPoint:4150,
    electronConfig: "[Kr] 4d7 5s1", shells: [2,8,18,15,1], discovery: "1844 (Karl Ernst Claus)", uses:{ en:["Electrodes & catalysis","Alloys"], si:["ඉලෙක්ට්‍රෝඩ් & උත්ප්‍රෙරක ","මශ්‍ර"] }
  },
  { atomicNumber:45, symbol:"Rh", name:{en:"Rhodium",si:"රෝඩියම්"}, weight:"102.91", category:"transition-metal", period:5, group:9, meltingPoint:1964, boilingPoint:3695,
    electronConfig: "[Kr] 4d8 5s1", shells: [2,8,18,16,1], discovery: "1803 (W. Wollaston)", uses:{ en:["Catalytic converters","Reflective coatings"], si:["උත්ප්‍රෙරක පරිවර්තනයට ","ප්‍රතිබිම්බනාරූප"] }
  },
  { atomicNumber:46, symbol:"Pd", name:{en:"Palladium",si:"පැලේඩියම්"}, weight:"106.42", category:"transition-metal", period:5, group:10, meltingPoint:1554.9, boilingPoint:2963,
    electronConfig: "[Kr] 4d10", shells: [2,8,18,18], discovery: "1803 (William Hyde Wollaston)", uses:{ en:["Catalytic converters","Hydrogen purification"], si:["උත්ප්‍රෙරක පරිවර්තනයට ","හයිඩ්රජන් පිරිසිදු කිරීම"] }
  },
  { atomicNumber:47, symbol:"Ag", name:{en:"Silver",si:"රෙදි"}, weight:"107.87", category:"transition-metal", period:5, group:11, meltingPoint:961.78, boilingPoint:2162,
    electronConfig: "[Kr] 4d10 5s1", shells: [2,8,18,18,1], discovery: "Ancient", uses:{ en:["Jewelry & tableware","Electronics (conductive)","Photography (historical)"], si:["ගහන හා තැඹිලි","විද්‍යුත් (චාංකාර)","ඡායා රූප (ඉතිහාස)"] }
  },
  { atomicNumber:48, symbol:"Cd", name:{en:"Cadmium",si:"කැඩ්මියම්"}, weight:"112.41", category:"transition-metal", period:5, group:12, meltingPoint:321.07, boilingPoint:767,
    electronConfig: "[Kr] 4d10 5s2", shells: [2,8,18,18,2], discovery: "1817 (Friedrich Stromeyer)", uses:{ en:["Nickel-cadmium batteries (historical)","Coatings & pigments"], si:["නිකල්-කැඩ්මියම් බැටරි","පෝෂක හා රංඟ"] }
  },
  { atomicNumber:49, symbol:"In", name:{en:"Indium",si:"ඉන්ඩියම්"}, weight:"114.82", category:"post-transition-metal", period:5, group:13, meltingPoint:156.6, boilingPoint:2072,
    electronConfig: "[Kr] 4d10 5s2 5p1", shells: [2,8,18,18,3], discovery: "1863 (Reich & Richter)", uses:{ en:["Semiconductor soldering","Transparent conductive coatings (ITO)"], si:["අර්ධ සන්නායක පෑස්සීමට ","පාරදෘශ්‍යවත්වන ඉලෙක්ට්‍රොඩ්"] }
  },
  { atomicNumber:50, symbol:"Sn", name:{en:"Tin",si:"ටින්"}, weight:"118.71", category:"post-transition-metal", period:5, group:14, meltingPoint:231.93, boilingPoint:2602,
    electronConfig: "[Kr] 4d10 5s2 5p2", shells: [2,8,18,18,4], discovery: "Ancient", uses:{ en:["Solder","Coatings","Alloys (bronze)"], si:["පැස්සීමට ","පෙත්","මශ්‍ර (බ්‍රෝන්ස්)"] }
  },
  { atomicNumber:51, symbol:"Sb", name:{en:"Antimony",si:"ඇන්ටිමනි "}, weight:"121.76", category:"metalloid", period:5, group:15, meltingPoint:630.63, boilingPoint:1587,
    electronConfig: "[Kr] 4d10 5s2 5p3", shells: [2,8,18,18,5], discovery: "Ancient", uses:{ en:["Flame retardants","Alloys & semiconductors (compounds)"], si:["ගිනි වැළැක්වීම","මශ්‍ර හා අර්ධ සන්නායක  (සංයෝග)"] }
  },
  { atomicNumber:52, symbol:"Te", name:{en:"Tellurium",si:"ටෙලුරියම්"}, weight:"127.60", category:"metalloid", period:5, group:16, meltingPoint:449.5, boilingPoint:988,
    electronConfig: "[Kr] 4d10 5s2 5p4", shells: [2,8,18,18,6], discovery: "1782 (Müller von Reichenstein)", uses:{ en:["Alloys (with steel)","Thermoelectric devices"], si:["මශ්‍ර","තර්මොඑලෙක්ට්‍රික් උපාංග"] }
  },
  { atomicNumber:53, symbol:"I", name:{en:"Iodine",si:"අයෝඩින්"}, weight:"126.90", category:"halogen", period:5, group:17, meltingPoint:113.7, boilingPoint:184.3,
    electronConfig: "[Kr] 4d10 5s2 5p5", shells: [2,8,18,18,7], discovery: "1811 (Bernard Courtois)", uses:{ en:["Antiseptics (tincture of iodine)","Nutrition (iodized salt)"], si:["ආශිවාදක (අයිඅඩින්)","පුෂ්ටික (ඉඔඩිනේෂන් ලුණු)"] }
  },
  { atomicNumber:54, symbol:"Xe", name:{en:"Xenon",si:"ශෙනන්"}, weight:"131.29", category:"noble-gas", period:5, group:18, meltingPoint:-111.8, boilingPoint:-108.12,
    electronConfig: "[Kr] 4d10 5s2 5p6", shells: [2,8,18,18,8], discovery: "1898 (Ramsay & Travers)", uses:{ en:["Anesthesia (historical)","Lighting & photography"], si:["නිර්වින්දනය ","ලයිට් සහ ඡායා රූප"] }
  },
  { atomicNumber:55, symbol:"Cs", name:{en:"Caesium",si:"සීසියම්"}, weight:"132.91", category:"alkali-metal", period:6, group:1, meltingPoint:28.5, boilingPoint:671,
    electronConfig: "[Xe] 6s1", shells: [2,8,18,18,8,1], discovery: "1860 (Bunsen & Kirchhoff)", uses:{ en:["Atomic clocks (primary standard)","Oil drilling fluids"], si:["පරමාණුක ඔරලොසුව  (කාල මානය)","තෙල් කන ජල"] }
  },
  { atomicNumber:56, symbol:"Ba", name:{en:"Barium",si:"බේරියම්"}, weight:"137.33", category:"alkaline-earth-metal", period:6, group:2, meltingPoint:727, boilingPoint:1880,
    electronConfig: "[Xe] 6s2", shells: [2,8,18,18,8,2], discovery: "1808 (Humphry Davy)", uses:{ en:["X-ray contrast agents (barium sulfate)","Drilling fluids"], si:["X-රේ විරෝධක (බේරියම් සල්ෆේට්)","තෙල් කන ජල"] }
  },
  { atomicNumber:57, symbol:"La", name:{en:"Lanthanum",si:"ලැන්ථනම්"}, weight:"138.91", category:"lanthanide", period:6, group:3, meltingPoint:920, boilingPoint:3464,
    electronConfig: "[Xe] 5d1 6s2", shells: [2,8,18,18,9,2], discovery: "1839 (Mosander)", uses:{ en:["Catalysts","Optical glass & camera lenses"], si:["උත්ප්‍රෙරකa","ඔප්ටික් වීදුරු"] }
  },
  { atomicNumber:58, symbol:"Ce", name:{en:"Cerium",si:"සීරියම්"}, weight:"140.12", category:"lanthanide", period:6, group:null, meltingPoint:795, boilingPoint:3426,
    electronConfig: "[Xe] 4f1 5d1 6s2", shells: [2,8,18,19,9,2], discovery: "1803 (Berzelius & Hisinger)", uses:{ en:["Catalytic converters (auto)","Polishing compounds"], si:["කැටලයිටික් කන්වර්ටර්","පොලීෂිං ද්‍රව්‍ය"] }
  },
  { atomicNumber:59, symbol:"Pr", name:{en:"Praseodymium",si:"ප්‍රසියොඩිමියම්"}, weight:"140.91", category:"lanthanide", period:6, group:null, meltingPoint:935, boilingPoint:3127,
    electronConfig: "[Xe] 4f3 6s2", shells: [2,8,18,21,8,2], discovery: "1885 (A. E. von Welsbach)", uses:{ en:["Magnets & alloys","Glass coloring"], si:["චුම්බක සහ මශ්‍ර","වීදුරු වර්ණ කිරීම"] }
  },
  { atomicNumber:60, symbol:"Nd", name:{en:"Neodymium",si:"නීයෝඩිමියම්"}, weight:"144.24", category:"lanthanide", period:6, group:null, meltingPoint:1024, boilingPoint:3074,
    electronConfig: "[Xe] 4f4 6s2", shells: [2,8,18,22,8,2], discovery: "1885 (A. E. von Welsbach)", uses:{ en:["Strong permanent magnets (NdFeB)","Lasers"], si:["බලවත් ස්ථිර චුම්බක (NdFeB)","ලේසර්"] }
  },
  { atomicNumber:61, symbol:"Pm", name:{en:"Promethium",si:"ප්‍රෝමේතියම්"}, weight:"145", category:"lanthanide", period:6, group:null, meltingPoint:null, boilingPoint:null,
    electronConfig: "[Xe] 4f5 6s2", shells: [2,8,18,23,8,2], discovery: "1945 (Marinsky, Glendenin, Coryell)", uses:{ en:["Research & luminous paint (very limited)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:62, symbol:"Sm", name:{en:"Samarium",si:"සෑමාරියම්"}, weight:"150.36", category:"lanthanide", period:6, group:null, meltingPoint:1072, boilingPoint:1794,
    electronConfig: "[Xe] 4f6 6s2", shells: [2,8,18,24,8,2], discovery: "1879 (Lecoq de Boisbaudran)", uses:{ en:["Magnets (SmCo)","Catalysts"], si:["චුම්බක (SmCo)","ප්‍රතික්‍රියාකාරක"] }
  },
  { atomicNumber:63, symbol:"Eu", name:{en:"Europium",si:"යුරෝපියම්"}, weight:"151.96", category:"lanthanide", period:6, group:null, meltingPoint:822, boilingPoint:1529,
    electronConfig: "[Xe] 4f7 6s2", shells: [2,8,18,25,8,2], discovery: "1901 (Demarçay)", uses:{ en:["Red/blue phosphors (TV/LED)","Nuclear control rods (research)"], si:["ಫොස්ෆර් (LED/TV)","නියුකලීය පාලන"] }
  },
  { atomicNumber:64, symbol:"Gd", name:{en:"Gadolinium",si:"ගැඩොලිනියම්"}, weight:"157.25", category:"lanthanide", period:6, group:null, meltingPoint:1313, boilingPoint:3273,
    electronConfig: "[Xe] 4f7 5d1 6s2", shells: [2,8,18,25,9,2], discovery: "1880 (Gadolini)", uses:{ en:["MRI contrast agents","Alloys & phosphors"], si:["MRI විරෝධක","මශ්‍ර සහ ෆොස්ෆර්"] }
  },
  { atomicNumber:65, symbol:"Tb", name:{en:"Terbium",si:"ටර්බියම්"}, weight:"158.93", category:"lanthanide", period:6, group:null, meltingPoint:1356, boilingPoint:3230,
    electronConfig: "[Xe] 4f9 6s2", shells: [2,8,18,27,8,2], discovery: "1843 (Mosander)", uses:{ en:["Phosphors (green)","Solid-state devices"], si:["ෆොස්ෆර් (කහුරු)","ස්ථානගත උපාංග"] }
  },
  { atomicNumber:66, symbol:"Dy", name:{en:"Dysprosium",si:"ඩිස්ප්‍රෝසියම්"}, weight:"162.50", category:"lanthanide", period:6, group:null, meltingPoint:1412, boilingPoint:2567,
    electronConfig: "[Xe] 4f10 6s2", shells: [2,8,18,28,8,2], discovery: "1886 (Auer von Welsbach)", uses:{ en:["Magnets & neutron-absorbing control rods"], si:["චුම්බක සහ නියුකලීය පාලක"] }
  },
  { atomicNumber:67, symbol:"Ho", name:{en:"Holmium",si:"හෝල්මියම්"}, weight:"164.93", category:"lanthanide", period:6, group:null, meltingPoint:1474, boilingPoint:2700,
    electronConfig: "[Xe] 4f11 6s2", shells: [2,8,18,29,8,2], discovery: "1878 (Delafontaine & Soret)", uses:{ en:["Lasers (solid-state)","Magnetic flux concentrators"], si:["ලේසර්","චුම්බක අවරණ"] }
  },
  { atomicNumber:68, symbol:"Er", name:{en:"Erbium",si:"ඉර්බියම්"}, weight:"167.26", category:"lanthanide", period:6, group:null, meltingPoint:1529, boilingPoint:2868,
    electronConfig: "[Xe] 4f12 6s2", shells: [2,8,18,30,8,2], discovery: "1843 (Mosander)", uses:{ en:["Optical amplifiers (fiber optics)","Lasers"], si:["ඔප්ටික් සම්බන්ධ (ෆයිබර්)","ලේසර්"] }
  },
  { atomicNumber:69, symbol:"Tm", name:{en:"Thulium",si:"තුලියම්"}, weight:"168.93", category:"lanthanide", period:6, group:null, meltingPoint:1545, boilingPoint:1950,
    electronConfig: "[Xe] 4f13 6s2", shells: [2,8,18,31,8,2], discovery: "1879 (G. Urbain)", uses:{ en:["Lasers (specialty)","Research"], si:["ලේසර් (විශේෂ)","ගවේෂණ"] }
  },
  { atomicNumber:70, symbol:"Yb", name:{en:"Ytterbium",si:"යිටර්බියම්"}, weight:"173.05", category:"lanthanide", period:6, group:null, meltingPoint:824, boilingPoint:1196,
    electronConfig: "[Xe] 4f14 6s2", shells: [2,8,18,32,8,2], discovery: "1878 (de Marignac)", uses:{ en:["Alloys & doping in lasers","Atomic clocks (research)"], si:["මශ්‍ර හා ලේසර්","පරමාණු පැය ගණන (ගවේෂණ)"] }
  },
  { atomicNumber:71, symbol:"Lu", name:{en:"Lutetium",si:"ලූටීසියම්"}, weight:"174.97", category:"lanthanide", period:6, group:3, meltingPoint:1663, boilingPoint:3402,
    electronConfig: "[Xe] 4f14 5d1 6s2", shells: [2,8,18,32,9,2], discovery: "1907 (Auer von Welsbach recognized)", uses:{ en:["Petroleum refining catalysts","Scintillators"], si:["තෙල් පිරිසිදු කිරීමේ ප්‍රතික්‍රියාකාරක","විකිරණ සැලකියම්"] }
  },

  { atomicNumber:72, symbol:"Hf", name:{en:"Hafnium",si:"හැෆ්නියම්"}, weight:"178.49", category:"transition-metal", period:6, group:4, meltingPoint:2233, boilingPoint:4876,
    electronConfig: "[Xe] 4f14 5d2 6s2", shells: [2,8,18,32,10,2], discovery: "1923 (D. Coster & Hevesy)", uses:{ en:["Nuclear control rods & alloys","High-temperature ceramics"], si:["නුකලීය පාලක හා මශ්‍ර","උෂ්ණත්ව-ප්‍රතිරෝධී සෙරැමික්"] }
  },
  { atomicNumber:73, symbol:"Ta", name:{en:"Tantalum",si:"ටැන්ටලම්"}, weight:"180.95", category:"transition-metal", period:6, group:5, meltingPoint:3017, boilingPoint:5458,
    electronConfig: "[Xe] 4f14 5d3 6s2", shells: [2,8,18,32,11,2], discovery: "1802 (Andersson & Ekeberg)", uses:{ en:["Electronics (capacitors)","Surgical implants"], si:["විදුලි උපාංග (Capacitors)","වෛද්‍ය ආදේශ"] }
  },
  { atomicNumber:74, symbol:"W", name:{en:"Tungsten",si:"ටංග්ස්ටන්"}, weight:"183.84", category:"transition-metal", period:6, group:6, meltingPoint:3422, boilingPoint:5555,
    electronConfig: "[Xe] 4f14 5d4 6s2", shells: [2,8,18,32,12,2], discovery: "1783 (Scheele, isolated 1783)", uses:{ en:["Filaments (lamp)","Alloys (cutting tools)"], si:["බල්බ කැටියන්","කඩන මෙවලම් මශ්‍ර"] }
  },
  { atomicNumber:75, symbol:"Re", name:{en:"Rhenium",si:"රෙනියම්"}, weight:"186.21", category:"transition-metal", period:6, group:7, meltingPoint:3186, boilingPoint:5596,
    electronConfig: "[Xe] 4f14 5d5 6s2", shells: [2,8,18,32,13,2], discovery: "1925 (Noddack & Tacke)", uses:{ en:["High-temperature superalloys","Catalysts"], si:["උෂ්ණත්ව-අධික සුපර්මශ්‍ර","ප්‍රතික්‍රියාකාරක"] }
  },
  { atomicNumber:76, symbol:"Os", name:{en:"Osmium",si:"ඔස්මියම්"}, weight:"190.23", category:"transition-metal", period:6, group:8, meltingPoint:3033, boilingPoint:5027,
    electronConfig: "[Xe] 4f14 5d6 6s2", shells: [2,8,18,32,14,2], discovery: "1803 (Smithson Tennant)", uses:{ en:["Alloys & fountain pen tips","Catalysts"], si:["මශ්‍ර සහ පෑන කෙලවුණු කොටස්","ප්‍රතික්‍රියාකාරක"] }
  },
  { atomicNumber:77, symbol:"Ir", name:{en:"Iridium",si:"අයිරිඩියම්"}, weight:"192.22", category:"transition-metal", period:6, group:9, meltingPoint:2446, boilingPoint:4130,
    electronConfig: "[Xe] 4f14 5d7 6s2", shells: [2,8,18,32,15,2], discovery: "1803 (Smithson Tennant)", uses:{ en:["High-temp crucibles & electrical contacts","Alloys"], si:["උෂ්ණත්ව-උච්ච කූඩු සහ විදුලි සම්බන්ධ","මශ්‍ර"] }
  },
  { atomicNumber:78, symbol:"Pt", name:{en:"Platinum",si:"ප්ලැටිනම්"}, weight:"195.08", category:"transition-metal", period:6, group:10, meltingPoint:1768, boilingPoint:3825,
    electronConfig: "[Xe] 4f14 5d9 6s1", shells: [2,8,18,32,17,1], discovery: "Ancient (isolated 1735)", uses:{ en:["Catalytic converters","Jewelry & lab equipment"], si:["කැටලයිටික් කන්වර්ටර්","ගහන සහ ප්‍රයෝගාගාර උපකරණ"] }
  },
  { atomicNumber:79, symbol:"Au", name:{en:"Gold",si:"රත්තරං "}, weight:"196.97", category:"transition-metal", period:6, group:11, meltingPoint:1064.18, boilingPoint:2856,
    electronConfig: "[Xe] 4f14 5d10 6s1", shells: [2,8,18,32,18,1], discovery: "Ancient", uses:{ en:["Jewelry & investment","Electronics (conductive)"], si:["ගහන හා ආයෝජන","විදුලි (චාංකාර)"] }
  },
  { atomicNumber:80, symbol:"Hg", name:{en:"Mercury",si:"රසදිය"}, weight:"200.59", category:"transition-metal", period:6, group:12, meltingPoint:-38.83, boilingPoint:356.73,
    electronConfig: "[Xe] 4f14 5d10 6s2", shells: [2,8,18,32,18,2], discovery: "Ancient", uses:{ en:["Thermometers (historical)","Industrial processes"], si:["තාපමාන මිනුම් (ඉතිහාස)","කාර්මික ක්‍රියාවලී"] }
  },
  { atomicNumber:81, symbol:"Tl", name:{en:"Thallium",si:"තැලියම්"}, weight:"204.38", category:"post-transition-metal", period:6, group:13, meltingPoint:304, boilingPoint:1473,
    electronConfig: "[Xe] 4f14 5d10 6s2 6p1", shells: [2,8,18,32,18,3], discovery: "1861 (A. E. Théodore de Gallois)", uses:{ en:["Electronics, specialty glass (limited)","Research"], si:["විදුලි, විශේෂ වීදුරු","ගවේෂණ"] }
  },
  { atomicNumber:82, symbol:"Pb", name:{en:"Lead",si:"ඊයම් "}, weight:"207.2", category:"post-transition-metal", period:6, group:14, meltingPoint:328, boilingPoint:1749,
    electronConfig: "[Xe] 4f14 5d10 6s2 6p2", shells: [2,8,18,32,18,4], discovery: "Ancient", uses:{ en:["Batteries (lead-acid)","Radiation shielding"], si:["බැටරි (lead-acid)","වික්රණ ආවරණ"] }
  },
  { atomicNumber:83, symbol:"Bi", name:{en:"Bismuth",si:"බිස්මත්"}, weight:"208.98", category:"post-transition-metal", period:6, group:15, meltingPoint:271.4, boilingPoint:1560,
    electronConfig: "[Xe] 4f14 5d10 6s2 6p3", shells: [2,8,18,32,18,5], discovery: "Ancient (isolated 1753)", uses:{ en:["Pharmaceuticals & alloys","Cosmetics (research/limited)"], si:["ඖෂධ සහ මශ්‍ර","කොස්මෙටික් (සීමිත)"] }
  },
  { atomicNumber:84, symbol:"Po", name:{en:"Polonium",si:"පොලෝනියම්"}, weight:"209", category:"post-transition-metal", period:6, group:16, meltingPoint:254, boilingPoint:962,
    electronConfig: "[Xe] 4f14 5d10 6s2 6p4", shells: [2,8,18,32,18,6], discovery: "1898 (Marie Curie)", uses:{ en:["Research, neutron sources (specialized)"], si:["ගවේෂණ, පරමාණු හඳුනාගැනීම"] }
  },
  { atomicNumber:85, symbol:"At", name:{en:"Astatine",si:"ඇස්ටටයින්"}, weight:"210", category:"halogen", period:6, group:17, meltingPoint:302, boilingPoint:337,
    electronConfig: "[Xe] 4f14 5d10 6s2 6p5", shells: [2,8,18,32,18,7], discovery: "1940 (Corson, MacKenzie & Segrè)", uses:{ en:["Research (radioactive, scarce)"], si:["ගවේෂණ (ක්ෂුද්‍ර, රේඩියෝ)"] }
  },
  { atomicNumber:86, symbol:"Rn", name:{en:"Radon",si:"රැඩනුම්"}, weight:"222", category:"noble-gas", period:6, group:18, meltingPoint:-71, boilingPoint:-61.8,
    electronConfig: "[Xe] 4f14 5d10 6s2 6p6", shells: [2,8,18,32,18,8], discovery: "1900 (Friedrich Dorn)", uses:{ en:["Research & medical (radiotherapy) limited"], si:["ගවේෂණ හා වෛද්‍ය (රේඩියෝ)"] }
  },
  { atomicNumber:87, symbol:"Fr", name:{en:"Francium",si:"ප්‍රැන්සිම්"}, weight:"223", category:"alkali-metal", period:7, group:1, meltingPoint:27, boilingPoint:677,
    electronConfig: "[Rn] 7s1", shells: [2,8,18,32,18,8,1], discovery: "1939 (Marguerite Perey)", uses:{ en:["Research (very short-lived)"], si:["ගවේෂණ (ශීඝ්‍ර සේවක)"] }
  },
  { atomicNumber:88, symbol:"Ra", name:{en:"Radium",si:"රේඩියම්"}, weight:"226", category:"alkaline-earth-metal", period:7, group:2, meltingPoint:700, boilingPoint:1140,
    electronConfig: "[Rn] 7s2", shells: [2,8,18,32,18,8,2], discovery: "1898 (Marie & Pierre Curie)", uses:{ en:["Medical (historical radiotherapy) limited"], si:["වෛද්‍ය (ඉතිහාස රේඩියෝ)"] }
  },
  { atomicNumber:89, symbol:"Ac", name:{en:"Actinium",si:"ඇක්ටිනියම්"}, weight:"227", category:"actinide", period:7, group:null, meltingPoint:1050, boilingPoint:3200,
    electronConfig: "[Rn] 6d1 7s2", shells: [2,8,18,32,18,9,2], discovery: "1899 (Debierne)", uses:{ en:["Research & neutron sources (specialized)"], si:["ගවේෂණ හා නියුට්‍රොන් මූලාශ්‍ර"] }
  },
  { atomicNumber:90, symbol:"Th", name:{en:"Thorium",si:"තොරියම් "}, weight:"232.04", category:"actinide", period:7, group:null, meltingPoint:1750, boilingPoint:4788,
    electronConfig: "[Rn] 6d2 7s2", shells: [2,8,18,32,18,10,2], discovery: "1829 (Berzelius)", uses:{ en:["Nuclear fuel (research)","High-temp ceramics"], si:["නුකලීය ඉන්ධන","උෂ්ණත්ව-ප්‍රතිරෝධී සෙරැමික්"] }
  },
  { atomicNumber:91, symbol:"Pa", name:{en:"Protactinium",si:"ප්‍රෝටැක්ටිනියම්"}, weight:"231.04", category:"actinide", period:7, group:null, meltingPoint:1572, boilingPoint:4000,
    electronConfig: "[Rn] 5f2 6d1 7s2", shells: [2,8,18,32,20,9,2], discovery: "1913 (Otto H. Göhring, M. Werner)", uses:{ en:["Research (very limited)"], si:["ගවේෂණ (සීමිත)"] }
  },
  { atomicNumber:92, symbol:"U", name:{en:"Uranium",si:"යුරේනියම්"}, weight:"238.03", category:"actinide", period:7, group:null, meltingPoint:1135, boilingPoint:4131,
    electronConfig: "[Rn] 5f3 6d1 7s2", shells: [2,8,18,32,21,9,2], discovery: "1789 (Martin Heinrich Klaproth)", uses:{ en:["Nuclear fuel & weapons (historical)","Radiation sources"], si:["නුකලීය ඉන්ධන","රේඩියෝ මූලාශ්‍ර"] }
  },
  { atomicNumber:93, symbol:"Np", name:{en:"Neptunium",si:"නෙප්ටියම්"}, weight:"237", category:"actinide", period:7, group:null, meltingPoint:644, boilingPoint:3902,
    electronConfig: "[Rn] 5f4 6d1 7s2", shells: [2,8,18,32,22,9,2], discovery: "1940 (McMillan & Abelson)", uses:{ en:["Research & nuclear fuel (limited)"], si:["ගවේෂණ හා නියුකලීය ඉන්ධන"] }
  },
  { atomicNumber:94, symbol:"Pu", name:{en:"Plutonium",si:"ප්ලුටෝනියම්"}, weight:"244", category:"actinide", period:7, group:null, meltingPoint:640, boilingPoint:3228,
    electronConfig: "[Rn] 5f6 7s2", shells: [2,8,18,32,24,8,2], discovery: "1940 (Seaborg, McMillan, Kennedy & Wahl)", uses:{ en:["Nuclear fuel & weapons (historical)","Radioisotopes (specialized)"], si:["නුකලීය ඉන්ධන හා අලෙවි","රේඩියෝ-ආශ්‍රිත"] }
  },
  { atomicNumber:95, symbol:"Am", name:{en:"Americium",si:"ඇමෙරීසියම්"}, weight:"243", category:"actinide", period:7, group:null, meltingPoint:1176, boilingPoint:2607,
    electronConfig: "[Rn] 5f7 7s2", shells: [2,8,18,32,25,8,2], discovery: "1944 (Seaborg et al.)", uses:{ en:["Smoke detectors (Americium-241)","Research"], si:["දුම්කූඩු බඳුන්","ගවේෂණ"] }
  },
  { atomicNumber:96, symbol:"Cm", name:{en:"Curium",si:"කියුරියම්"}, weight:"247", category:"actinide", period:7, group:null, meltingPoint:1345, boilingPoint:3110,
    electronConfig: "[Rn] 5f7 6d1 7s2", shells: [2,8,18,32,25,9,2], discovery: "1944 (Seaborg et al.)", uses:{ en:["Research & neutron sources (specialized)"], si:["ගවේෂණ හා නියුට්‍රොන් මූලාශ්‍ර"] }
  },
  { atomicNumber:97, symbol:"Bk", name:{en:"Berkelium",si:"බර්කෙලියම්"}, weight:"247", category:"actinide", period:7, group:null, meltingPoint:986, boilingPoint:2627,
    electronConfig: "[Rn] 5f9 7s2", shells: [2,8,18,32,27,8,2], discovery: "1949 (Ghiorso et al.)", uses:{ en:["Research (radioactive)"], si:["ගවේෂණ (රේඩියෝ)"] }
  },
  { atomicNumber:98, symbol:"Cf", name:{en:"Californium",si:"කැලිෆෝනියම්"}, weight:"251", category:"actinide", period:7, group:null, meltingPoint:900, boilingPoint:1745,
    electronConfig: "[Rn] 5f10 7s2", shells: [2,8,18,32,28,8,2], discovery: "1950 (Seaborg et al.)", uses:{ en:["Neutron sources (industrial & research)"], si:["නියුට්‍රොන් මූලාශ්‍ර"] }
  },
  { atomicNumber:99, symbol:"Es", name:{en:"Einsteinium",si:"අයින්ස්ටේනියම්"}, weight:"252", category:"actinide", period:7, group:null, meltingPoint:860, boilingPoint:null,
    electronConfig: "[Rn] 5f11 7s2", shells: [2,8,18,32,29,8,2], discovery: "1952 (Lawrence Berkeley Lab)", uses:{ en:["Research (rare, radioactive)"], si:["ගවේෂණ (අද්විතීය)"] }
  },
  { atomicNumber:100, symbol:"Fm", name:{en:"Fermium",si:"ෆර්මියම්"}, weight:"257", category:"actinide", period:7, group:null, meltingPoint:null, boilingPoint:null,
    electronConfig: "[Rn] 5f12 7s2", shells: [2,8,18,32,30,8,2], discovery: "1952 (Lawrence Berkeley Lab)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ (උත්පාදිත)"] }
  },
  { atomicNumber:101, symbol:"Md", name:{en:"Mendelevium",si:"මෙන්ඩලෙවියම්"}, weight:"258", category:"actinide", period:7, group:null, meltingPoint:null, boilingPoint:null,
    electronConfig: "[Rn] 5f13 7s2", shells: [2,8,18,32,31,8,2], discovery: "1955 (Lawrence Berkeley Lab)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ (උත්පාදිත)"] }
  },
  { atomicNumber:102, symbol:"No", name:{en:"Nobelium",si:"නොබෙලියම්"}, weight:"259", category:"actinide", period:7, group:null, meltingPoint:827, boilingPoint:null,
    electronConfig: "[Rn] 5f14 7s2", shells: [2,8,18,32,32,8,2], discovery: "1958 (various teams)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ (උත්පාදිත)"] }
  },
  { atomicNumber:103, symbol:"Lr", name:{en:"Lawrencium",si:"ලෝරෙන්සියම්"}, weight:"262", category:"actinide", period:7, group:3, meltingPoint:null, boilingPoint:null,
    electronConfig: "[Rn] 5f14 7s2 7p1", shells: [2,8,18,32,32,9,2], discovery: "1961 (Lawrence Berkeley Lab)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ (උත්පාදිත)"] }
  },
  { atomicNumber:104, symbol:"Rf", name:{en:"Rutherfordium",si:"රදර්ෆෝඩියම්"}, weight:"267", category:"transition-metal", period:7, group:4,
    electronConfig: "[Rn] 5f14 6d2 7s2", shells: [2,8,18,32,32,10,2], discovery: "1964 (Dubna & Berkeley)", uses:{ en:["Research (very limited)"], si:["ගවේෂණ (සීමිත)"] }
  },
  { atomicNumber:105, symbol:"Db", name:{en:"Dubnium",si:"ඩබ්නියම්"}, weight:"270", category:"transition-metal", period:7, group:5,
    electronConfig: "[Rn] 5f14 6d3 7s2", shells: [2,8,18,32,32,11,2], discovery: "1968 (Dubna & Berkeley)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:106, symbol:"Sg", name:{en:"Seaborgium",si:"සීබෝර්ගියම්"}, weight:"271", category:"transition-metal", period:7, group:6,
    electronConfig: "[Rn] 5f14 6d4 7s2", shells: [2,8,18,32,32,12,2], discovery: "1974 (Berkeley)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:107, symbol:"Bh", name:{en:"Bohrium",si:"බෝරියම්"}, weight:"270", category:"transition-metal", period:7, group:7,
    electronConfig: "[Rn] 5f14 6d5 7s2", shells: [2,8,18,32,32,13,2], discovery: "1981 (Berkeley & Dubna)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:108, symbol:"Hs", name:{en:"Hassium",si:"හැසියම්"}, weight:"277", category:"transition-metal", period:7, group:8,
    electronConfig: "[Rn] 5f14 6d6 7s2", shells: [2,8,18,32,32,14,2], discovery: "1984 (GSI Darmstadt)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:109, symbol:"Mt", name:{en:"Meitnerium",si:"මයිට්නෙරියම්"}, weight:"278", category:"transition-metal", period:7, group:9,
    electronConfig: "[Rn] 5f14 6d7 7s2", shells: [2,8,18,32,32,15,2], discovery: "1982 (GSI Darmstadt)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:110, symbol:"Ds", name:{en:"Darmstadtium",si:"ඩාම්ස්ටැඩියම්"}, weight:"281", category:"transition-metal", period:7, group:10,
    electronConfig: "[Rn] 5f14 6d8 7s2", shells: [2,8,18,32,32,16,2], discovery: "1994 (GSI Darmstadt)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:111, symbol:"Rg", name:{en:"Roentgenium",si:"රෙන්ට්ජෙනියම්"}, weight:"282", category:"transition-metal", period:7, group:11,
    electronConfig: "[Rn] 5f14 6d9 7s2", shells: [2,8,18,32,32,17,2], discovery: "1994 (GSI Darmstadt)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:112, symbol:"Cn", name:{en:"Copernicium",si:"කොපර්නීසියම්"}, weight:"285", category:"transition-metal", period:7, group:12,
    electronConfig: "[Rn] 5f14 6d10 7s2", shells: [2,8,18,32,32,18,2], discovery: "1996 (GSI Darmstadt)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:113, symbol:"Nh", name:{en:"Nihonium",si:"නයිහෝනියම්"}, weight:"286", category:"post-transition-metal", period:7, group:13,
    electronConfig: "[Rn] 5f14 6d10 7s2 7p1", shells: [2,8,18,32,32,18,3], discovery: "2004 (RIKEN)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:114, symbol:"Fl", name:{en:"Flerovium",si:"ෆ්ලෙරෝවියම්"}, weight:"289", category:"post-transition-metal", period:7, group:14,
    electronConfig: "[Rn] 5f14 6d10 7s2 7p2", shells: [2,8,18,32,32,18,4], discovery: "1998 (JINR & Flerov Lab)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:115, symbol:"Mc", name:{en:"Moscovium",si:"මොස්කෝවියම්"}, weight:"290", category:"post-transition-metal", period:7, group:15,
    electronConfig: "[Rn] 5f14 6d10 7s2 7p3", shells: [2,8,18,32,32,18,5], discovery: "2003 (JINR)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:116, symbol:"Lv", name:{en:"Livermorium",si:"ලිවර්මෝරියම්"}, weight:"293", category:"post-transition-metal", period:7, group:16,
    electronConfig: "[Rn] 5f14 6d10 7s2 7p4", shells: [2,8,18,32,32,18,6], discovery: "2000 (JINR & LLNL)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:117, symbol:"Ts", name:{en:"Tennessine",si:"ටෙනසිමීන්"}, weight:"294", category:"halogen", period:7, group:17,
    electronConfig: "[Rn] 5f14 6d10 7s2 7p5", shells: [2,8,18,32,32,18,7], discovery: "2010 (JINR & ORNL)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  },
  { atomicNumber:118, symbol:"Og", name:{en:"Oganesson",si:"ඔගැනેસන්"}, weight:"294", category:"noble-gas", period:7, group:18,
    electronConfig: "[Rn] 5f14 6d10 7s2 7p6", shells: [2,8,18,32,32,18,8], discovery: "2002 (JINR & GSI)", uses:{ en:["Research (synthetic)"], si:["ගවේෂණ"] }
  }
];



   