export interface BreedData {
  id: string;
  name: string;
  type: "cattle" | "buffalo";
  scientificName: string;
  origin: string;
  description: string;
  traits: string[];
  image: string;
  milkYield?: string;
}

export const breeds: BreedData[] = [
  {
    id: "gir",
    name: "Gir",
    type: "cattle",
    scientificName: "Bos indicus",
    origin: "Gujarat",
    description: "One of the principal Zebu breeds originating in India. Known for high milk production and heat tolerance. Distinctive curved horns and prominent forehead.",
    traits: ["Curved horns", "Red/white spotted coat", "High milk yield", "Heat resistant", "Prominent hump"],
    milkYield: "6-10 L/day",
    image: "gir-cow",
  },
  {
    id: "sahiwal",
    name: "Sahiwal",
    type: "cattle",
    scientificName: "Bos indicus",
    origin: "Punjab",
    description: "A premium dairy breed from the Punjab region. Reddish-brown coat with a docile temperament. Among the best dairy breeds in India.",
    traits: ["Reddish-brown coat", "Docile temperament", "Loose skin", "Short horns", "Heavy build"],
    milkYield: "8-12 L/day",
    image: "sahiwal-cow",
  },
  {
    id: "tharparkar",
    name: "Tharparkar",
    type: "cattle",
    scientificName: "Bos indicus",
    origin: "Rajasthan",
    description: "A dual-purpose breed from the Thar desert region. White/grey coat, well adapted to arid conditions with good milk production capacity.",
    traits: ["White/grey coat", "Desert adapted", "Medium horns", "Dual purpose", "Sturdy build"],
    milkYield: "5-8 L/day",
    image: "tharparkar-cow",
  },
  {
    id: "red-sindhi",
    name: "Red Sindhi",
    type: "cattle",
    scientificName: "Bos indicus",
    origin: "Sindh (Pakistan/Gujarat)",
    description: "A dairy breed known for deep red coat color and excellent milk production. Highly adaptable to tropical climates.",
    traits: ["Deep red coat", "Short horns", "Compact body", "Tick resistant", "Good milker"],
    milkYield: "5-8 L/day",
    image: "red-sindhi",
  },
  {
    id: "kangayam",
    name: "Kangayam",
    type: "cattle",
    scientificName: "Bos indicus",
    origin: "Tamil Nadu",
    description: "A draught breed from Tamil Nadu known for strength and endurance. Grey-white coat with a compact, muscular build.",
    traits: ["Grey-white coat", "Strong build", "Draught purpose", "Upward horns", "Muscular"],
    milkYield: "2-4 L/day",
    image: "kangayam",
  },
  {
    id: "murrah",
    name: "Murrah",
    type: "buffalo",
    scientificName: "Bubalus bubalis",
    origin: "Haryana",
    description: "The most famous buffalo breed in India, known as the 'Water Buffalo'. Jet black with tightly curled horns and the highest milk fat content.",
    traits: ["Jet black skin", "Curled horns", "High fat milk", "Heavy body", "Best dairy buffalo"],
    milkYield: "10-16 L/day",
    image: "murrah-buffalo",
  },
  {
    id: "jaffarabadi",
    name: "Jaffarabadi",
    type: "buffalo",
    scientificName: "Bubalus bubalis",
    origin: "Gujarat",
    description: "The heaviest Indian buffalo breed from Jaffarabad, Gujarat. Massive body with wide, heavy horns drooping on each side.",
    traits: ["Massive body", "Wide drooping horns", "Black coat", "High milk yield", "Docile"],
    milkYield: "8-12 L/day",
    image: "jaffarabadi",
  },
];

export const breedImages: Record<string, string> = {};
