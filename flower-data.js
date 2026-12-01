export const flowers = [
  {
    id: "hibiscus", name: "Hibiscus", latin: "Hibiscus rosa-sinensis",
    pigments: "Anthocyanins", tissue: "Petals", solvent: "Water or ethanol",
    characteristics: "Five-petal tropical bloom with a prominent staminal column.",
    extraction: "Wash and dry petals, then macerate a measured mass in distilled water or ethanol and filter.",
    status: "tested", badge: "Reliable", image: "images/hibiscus.jpg", accent: "#df5d66", soft: "#f8dfe2",
    phColors: ["#a72d4c", "#ca4770", "#e87a77", "#9d6591", "#735b9d", "#7b8b67", "#9cac5a"],
    responseLabels: { acidic: "Bright red / pink", neutral: "Purplish mauve", basic: "Green to yellow-green" },
    suitability: "Existing project comparison — usable candidate",
    response: ["Existing record: red/pink", "Existing record: pink/red", "Existing record: mauve", "Existing record: purple/blue", "Existing record: green"]
  },
  {
    id: "butterfly", name: "Butterfly pea", latin: "Clitoria ternatea",
    pigments: "Anthocyanins", tissue: "Petals", solvent: "Water",
    characteristics: "Blue, butterfly-shaped banner and keel petals.",
    extraction: "Infuse fresh or dried petals in measured water, then filter; document solvent, temperature and concentration.",
    status: "tested", badge: "Top pick", image: "images/butterfly-pea.jpg", accent: "#4d62d8", soft: "#e2e6ff",
    phColors: ["#ef6f91", "#dc6bb1", "#7e67bf", "#4d62d8", "#3d70ca", "#64a75d", "#b4b951"],
    responseLabels: { acidic: "Pink to purple", neutral: "Blue / violet", basic: "Green to yellow-green" },
    suitability: "Existing project comparison — strongest recorded candidate",
    response: ["Existing record: pink/purple", "Existing record: purple", "Existing record: blue/violet", "Existing record: blue", "Existing record: green/yellow-green"]
  },
  {
    id: "rose", name: "Rose", latin: "Rosa rubiginosa",
    pigments: "Anthocyanins and flavonoids", tissue: "Petals", solvent: "Water or ethanol",
    characteristics: "Many-petalled, fragrant bloom with overlapping petals.",
    extraction: "Remove petals, wash and macerate with a chosen solvent, then filter and store protected from light.",
    status: "tested", badge: "Accessible", image: "images/rose.jpg", accent: "#c94f8f", soft: "#f8dfef",
    phColors: ["#b8426d", "#dc6e94", "#e9a8b8", "#d69cb4", "#d8a2a7", "#b8aa79", "#bbb84c"],
    responseLabels: { acidic: "Pink-red", neutral: "Pale pink", basic: "Yellowish green" },
    suitability: "Existing project comparison — usable with moderate contrast",
    response: ["Existing record: pink-red", "Existing record: pale pink", "Existing record: pale pink", "Existing record: mauve", "Existing record: yellowish green"]
  },
  {
    id: "marigold", name: "Marigold", latin: "Tagetes erecta",
    pigments: "Carotenoids and flavonoids", tissue: "Ray florets", solvent: "To be selected",
    characteristics: "Dense, rounded flower head made of overlapping ray florets.",
    extraction: "Test protocol not yet recorded. A future study should compare fresh mass, solvent, temperature and filtration.",
    status: "exploratory", badge: "Research candidate", image: "images/marigold.jpg", accent: "#d7a52b", soft: "#f7edcf",
    suitability: "Not rated — no pH testing recorded",
    response: ["Not recorded", "Not recorded", "Not recorded", "Not recorded", "Not recorded"]
  },
  {
    id: "orchid", name: "Orchid", latin: "Phalaenopsis spp.",
    pigments: "Anthocyanins, flavonoids", tissue: "Petals and lip", solvent: "To be selected",
    characteristics: "Three sepals and three petals, including an enlarged, differentiated lip.",
    extraction: "Test protocol not yet recorded. Include the lip and petals only after defining a repeatable tissue and solvent method.",
    status: "exploratory", badge: "Research candidate", image: "images/orchid.jpg", accent: "#9b4da1", soft: "#eadcec",
    suitability: "Not rated — no pH testing recorded",
    response: ["Not recorded", "Not recorded", "Not recorded", "Not recorded", "Not recorded"]
  },
  {
    id: "tulip", name: "Tulip", latin: "Tulipa gesneriana",
    pigments: "Anthocyanins and carotenoids", tissue: "Tepals", solvent: "To be selected",
    characteristics: "Cup-shaped bloom with six tepal segments.",
    extraction: "Test protocol not yet recorded. Compare tepals from uniform cultivars with a controlled extraction method.",
    status: "exploratory", badge: "Research candidate", image: "images/tulip.jpg", accent: "#d64d3c", soft: "#f5ded6",
    suitability: "Not rated — no pH testing recorded",
    response: ["Not recorded", "Not recorded", "Not recorded", "Not recorded", "Not recorded"]
  },
  {
    id: "jasmine", name: "Jasmine", latin: "Jasminum spp.",
    pigments: "Flavonoids and aromatic compounds", tissue: "Petals", solvent: "To be selected",
    characteristics: "Small, usually white, star-shaped flowers with a strong fragrance.",
    extraction: "Test protocol not yet recorded. Jasmine extraction requires a repeatable pigment protocol and should avoid fragrance additives.",
    status: "exploratory", badge: "Research candidate", image: "images/jasmine.jpg", accent: "#dad7aa", soft: "#f2f1df",
    suitability: "Not rated — no pH testing recorded",
    response: ["Not recorded", "Not recorded", "Not recorded", "Not recorded", "Not recorded"]
  },
  {
    id: "periwinkle", name: "Periwinkle", latin: "Catharanthus roseus",
    pigments: "Anthocyanins and flavonoids", tissue: "Petals", solvent: "To be selected",
    characteristics: "Flat, five-lobed corolla with a contrasting central throat.",
    extraction: "Test protocol not yet recorded. Future work needs fresh tissue controls and an appropriate extraction solvent.",
    status: "exploratory", badge: "Research candidate", image: "images/periwinkle.jpg", accent: "#8659a4", soft: "#e9ddef",
    suitability: "Not rated — no pH testing recorded",
    response: ["Not recorded", "Not recorded", "Not recorded", "Not recorded", "Not recorded"]
  }
];
