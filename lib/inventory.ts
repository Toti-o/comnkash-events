export type InventoryItem = {
  id: string;
  category: "chairs" | "tables" | "tents" | "linens" | "tableware" | "decor";
  name: string;
  nameSw: string;
  desc: string;
  descSw: string;
  image: string;
  unit: string;
  unitSw: string;
};

export const inventory: InventoryItem[] = [
  {
    id: "chiavari",
    category: "chairs",
    name: "Chiavari chairs",
    nameSw: "Viti vya Chiavari",
    desc: "Gold and white Chiavari seating — the event standard.",
    descSw: "Viti vya dhahabu na nyeupe vya Chiavari — kiwango cha hafla.",
    image: "/inventory/chiavari.jpg",
    unit: "per chair",
    unitSw: "kwa kiti",
  },
  {
    id: "bistro",
    category: "chairs",
    name: "Bistro chairs",
    nameSw: "Viti vya bistro",
    desc: "Rattan and metal bistro seating for receptions and garden events.",
    descSw: "Viti vya rattan na chuma kwa mapokezi na hafla za bustani.",
    image: "/inventory/bistro.jpg",
    unit: "per chair",
    unitSw: "kwa kiti",
  },
  {
    id: "plastic",
    category: "chairs",
    name: "Plastic chairs",
    nameSw: "Viti vya plastiki",
    desc: "White plastic seating for large gatherings and outdoor events.",
    descSw: "Viti vya plastiki nyeupe kwa mikusanyiko mikubwa na hafla za nje.",
    image: "/inventory/plastic.jpg",
    unit: "per chair",
    unitSw: "kwa kiti",
  },
  {
    id: "vip",
    category: "chairs",
    name: "VIP chairs",
    nameSw: "Viti vya VIP",
    desc: "Upholstered VIP seating for the head table and guest of honour.",
    descSw: "Viti vya VIP vilivyowekewa kwa meza kuu na mgeni wa heshima.",
    image: "/inventory/vip.jpg",
    unit: "per chair",
    unitSw: "kwa kiti",
  },
  {
    id: "round-table",
    category: "tables",
    name: "Round tables",
    nameSw: "Meza za mviringo",
    desc: "6–10 seat round tables for weddings, galas, and dinners.",
    descSw: "Meza za mviringo za viti 6–10 kwa harusi, sherehe, na chakula.",
    image: "/inventory/round-table.jpg",
    unit: "per table",
    unitSw: "kwa meza",
  },
  {
    id: "rect-table",
    category: "tables",
    name: "Rectangular tables",
    nameSw: "Meza za mstatili",
    desc: "Buffet and conference tables for corporate and long-format seating.",
    descSw: "Meza za buffet na mkutano kwa kampuni na mpangilio mrefu.",
    image: "/inventory/rect-table.jpg",
    unit: "per table",
    unitSw: "kwa meza",
  },
  {
    id: "marquee",
    category: "tents",
    name: "Marquee tents",
    nameSw: "Hema za marquee",
    desc: "White event marquees — weatherproof, any size.",
    descSw: "Hema nyeupe za hafla — sugu kwa hali ya hewa, ukubwa wowote.",
    image: "/inventory/marquee.jpg",
    unit: "per day",
    unitSw: "kwa siku",
  },
  {
    id: "linen",
    category: "linens",
    name: "Tablecloths & overlays",
    nameSw: "Vitambaa vya meza",
    desc: "White, gold, red, and custom colour linens.",
    descSw: "Vitambaa vya rangi nyeupe, dhahabu, nyekundu, na maalum.",
    image: "/inventory/linen.jpg",
    unit: "per table",
    unitSw: "kwa meza",
  },
  {
    id: "tableware",
    category: "tableware",
    name: "Plates, cutlery & glassware",
    nameSw: "Sahani, kisu na glasi",
    desc: "Full table settings — plates, cutlery, glasses, napkins.",
    descSw: "Mpangilio kamili wa meza — sahani, kisu na uma, glasi, leso.",
    image: "/inventory/tableware.jpg",
    unit: "per setting",
    unitSw: "kwa mpangilio",
  },
  {
    id: "balloon",
    category: "decor",
    name: "Balloon decor",
    nameSw: "Mapambo ya puto",
    desc: "Welcome arches, backdrops, and balloon arches in your colours.",
    descSw: "Matao ya kukaribisha, mandhari, na matao ya puto kwa rangi yako.",
    image: "/inventory/balloon.jpg",
    unit: "per set",
    unitSw: "kwa seti",
  },
];

export const categories = [
  { key: "chairs", en: "Chairs & Seating", sw: "Viti na Nafasi" },
  { key: "tables", en: "Tables", sw: "Meza" },
  { key: "tents", en: "Tents", sw: "Hema" },
  { key: "linens", en: "Linens", sw: "Vitambaa" },
  { key: "tableware", en: "Tableware", sw: "Vyombo vya Meza" },
  { key: "decor", en: "Decor", sw: "Mapambo" },
] as const;