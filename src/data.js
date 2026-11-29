export const booths = [
  {
    name: "Retro Booth",
    tag: "First Roll",
    desc: "Classic open-air photobooth with a separate printer.",
    events: [
      "Corporate Brand Activations & PR Launches",
      "Music Festivals & Live Shows",
      "Proms & Formal School Dances",
      "Trade Expos & Conventions",
      "Charity Galas & Pop-up Markets",
    ],
  },
  {
    name: "Compact Booth",
    tag: "Built-in printer",
    desc: "Compact booth with a concealed, built-in printer.",
    events: [
      "Corporate Brand Activations & PR Launches",
      "Music Festivals & Live Shows",
      "Proms & Formal School Dances",
      "Trade Expos & Conventions",
      "Charity Galas & Pop-up Markets",
    ],
  },
  {
    name: "Kiosk Box",
    tag: "Box type",
    desc: "A box-type kiosk booth with curtain entry and print slot.",
    events: [
      "Corporate Brand Activations & PR Launches",
      "Nuptials & Wedding Receptions",
      "Music Festivals & Live Shows",
      "Proms & Formal School Dances",
      "Trade Expos & Conventions",
      "Charity Galas & Pop-up Markets",
      "Milestone Birthdays & Debut Celebrations",
    ],
  },
  {
    name: "Kiosk Circle",
    tag: "Circle type",
    desc: "A circle-type kiosk booth with an open curtain front.",
    events: [
      "Corporate Brand Activations & PR Launches",
      "Nuptials & Wedding Receptions",
      "Music Festivals & Live Shows",
      "Proms & Formal School Dances",
      "Trade Expos & Conventions",
      "Charity Galas & Pop-up Markets",
      "Milestone Birthdays & Debut Celebrations",
    ],
  },
];

export const packages = [
  {
    name: "First Roll",
    duration: "2 hours",
    price: 5500,
    extraHour: 1500,
    color: "blue",
    inclusions: [
      "Unlimited sessions and prints",
      "1 choice of print out",
      "One customized print design",
      "Standard backdrop",
      "Basic props",
      "Two booth attendants",
      "Digital copies and online gallery",
    ],
  },
  {
    name: "Signature Roll",
    duration: "3 hours",
    price: 7500,
    extraHour: 1500,
    color: "yellow",
    featured: true,
    inclusions: [
      "Unlimited sessions and prints",
      "Choice of print out",
      "One customized print design",
      "Premium backdrop",
      "Standard props",
      "Two booth attendants",
      "Personalized welcome screen",
      "Digital copies and online gallery",
    ],
  },
  {
    name: "Full Roll",
    duration: "3 hours",
    price: 12500,
    extraHour: 1500,
    color: "blue",
    inclusions: [
      "Unlimited sessions and prints",
      "Choice of print out",
      "Premium backdrop",
      "Video guestbook station",
      "Standard props",
      "Two booth attendants",
      "Personalized welcome screen",
      "Digital copies and online gallery",
    ],
  },
];

export const prints = [
  { name: "Polaroid", size: "3 x 4", color: "yellow", w: 3, h: 4 },
  { name: "4R", size: "6 x 4", color: "blue", w: 6, h: 4 },
  { name: "Photostrip", size: "2 x 6", color: "yellow", w: 2, h: 6 },
];

export const addons = [
  { label: "Additional booth hour", price: "+₱1,500" },
  { label: "Split service hour", price: "+₱1,000" },
  { label: "Video guestbook", price: "+₱4,500" },
  { label: "Custom backdrop", price: "TBD" },
  { label: "Booth decal", price: "TBD" },
  { label: "Brand signage", price: "TBD" },
];

export const surcharges = [
  { label: "Odd surcharge", note: "Events that start before 8AM or end at 10PM and beyond", price: "+₱1,000" },
  { label: "PH surcharge", note: "Public holidays", price: "+₱1,000" },
  { label: "Double side print", note: "Polaroid only", price: "+₱2,000" },
  { label: "Out-of-area transportation", note: "Outside Manila", price: "Based on location" },
];

export const eventTypes = [
  "Corporate Brand Activation / PR Launch",
  "Wedding / Reception",
  "Music Festival / Live Show",
  "Prom / School Dance",
  "Trade Expo / Convention",
  "Charity Gala / Pop-up Market",
  "Birthday / Debut",
  "Other",
];

export const peso = (n) => "₱" + n.toLocaleString("en-PH");
