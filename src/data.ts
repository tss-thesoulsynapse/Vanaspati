import hero01 from './assets/hero/hero-01.jpg.jpg';
import hero02 from './assets/hero/hero-02.jpg.jpg';
import hero03 from './assets/hero/hero-03.jpg.jpg';
import hero04 from './assets/hero/hero-04.jpg.jpg';

import galleryField from './assets/gallery/gallery-field.jpg.jpg';
import galleryHands from './assets/gallery/gallery-hands.jpg.jpg';
import gallerySaplings from './assets/gallery/gallery-saplings.jpg.jpg';
import gallerySunflower from './assets/gallery/gallery-sunflower.jpg.jpg';

import growerSantosh from './assets/grower/grower-santosh.jpg.jpg';
import growerShyamal from './assets/grower/grower-shyamal.jpg.jpg';
import growerRekha from './assets/grower/grower-rekha.jpg.jpg';

export const GROWERS = [
  {
    id: 1,
    initials: 'SM',
    photo: growerSantosh,
    name: 'Santosh Mondal',
    village: 'Marakpur, North 24 Parganas',
    years: 18,
    specialty: 'Herbs & Indoor Plants',
    quote: 'I have been growing tulsi and curry leaf since before my children were born. The soil here knows what it\'s doing.',
  },
  {
    id: 2,
    initials: 'SD',
    photo: growerShyamal,
    name: 'Shyamal Das',
    village: 'Badarhat, North 24 Parganas',
    years: 26,
    specialty: 'Fruit Trees & Flowering Plants',
    quote: 'A fruit tree takes years to give. Most people don\'t have that patience. I grow it for them.',
  },
  {
    id: 3,
    initials: 'RB',
    photo: growerRekha,
    name: 'Rekha Biswas',
    village: 'Badar, North 24 Parganas',
    years: 11,
    specialty: 'Flowers & Climbers',
    quote: 'My husband thought flowers were a waste of land. Now he waters them every morning.',
  },
  {
    id: 4,
    initials: 'PH',
    name: 'Probir Haldar',
    village: 'Kankinara, North 24 Parganas',
    years: 34,
    specialty: 'Exotic & Rare Plants',
    quote: 'Some plants take three years before they show you anything. I have learned to wait without worrying.',
  },
];

export const GALLERY_PHOTOS = [
  {
    src: hero01,
    caption: 'The field doesn\'t wait for anyone.',
    location: 'Marakpur, North 24 Parganas',
    grower: 'Santosh Mondal',
  },
  {
    src: hero02,
    caption: 'Thirty years of growing, held in two hands.',
    location: 'Badarhat, North 24 Parganas',
    grower: 'Shyamal Das',
  },
  {
    src: hero03,
    caption: 'She built this. She knows what lasts.',
    location: 'Badar, North 24 Parganas',
    grower: 'Rekha Biswas',
  },
  {
    src: hero04,
    caption: 'Work passed down without a word.',
    location: 'North 24 Parganas, West Bengal',
    grower: 'Probir Haldar',
  },
];

export const FIELD_CARDS = [
  {
    src: galleryField,
    bgFrom: '#2d4a1e',
    bgTo: '#4a6a2a',
    location: 'MARAKPUR, NORTH 24 PARGANAS',
    caption: 'Morning light over the nursery, before the city wakes up.',
    grower: 'Santosh Mondal',
  },
  {
    src: galleryHands,
    bgFrom: '#3a3010',
    bgTo: '#7a6020',
    location: 'BADARHAT, NORTH 24 PARGANAS',
    caption: 'Three decades of growing — Shyamal still starts every morning by checking the soil.',
    grower: 'Shyamal Das',
  },
  {
    src: gallerySaplings,
    bgFrom: '#3d2414',
    bgTo: '#6a3a20',
    location: 'BADAR, NORTH 24 PARGANAS',
    caption: 'The monsoon that saved the orchard.',
    grower: 'Rekha Biswas',
  },
  {
    src: gallerySunflower,
    bgFrom: '#1a2d14',
    bgTo: '#2d4a1e',
    location: 'KANKINARA, NORTH 24 PARGANAS',
    caption: 'Seedlings that will reach someone\'s balcony in Kolkata or Howrah.',
    grower: 'Probir Haldar',
  },
];

export const PLANTS = [
  {
    id: 1,
    name: 'Tulsi (Holy Basil)',
    score: 94,
    matchLabel: 'Strong Match',
    reason: 'Sacred and aromatic, thrives indoors with minimal care and indirect light.',
    tagline: 'Thrives in indirect light, perfect for apartments',
    why: 'Tulsi grows beautifully in Bengali apartments. It needs only 2–3 hours of indirect sun and tolerates forgetful watering habits. Common in Bengal households for generations.',
    difficulty: 'Easy',
    water: 'Twice a week',
    sunlight: 'Indirect, 2–3 hrs',
    potSize: '6–8 inch',
    growth: 'Upright bush',
    lifespan: '2–3 years',
    dos: [
      'Water at the base, not the leaves',
      'Place near an east-facing window',
      'Use well-draining sandy loam soil',
    ],
    donts: [
      'Do not overwater — roots rot easily',
      'Avoid cold drafts in winter',
      'Do not use heavy clay pots',
    ],
    grower: 0,
    fitScores: { climate: 'green', sunlight: 'green', care: 'green', space: 'green' },
    bgFrom: '#2D5A3D',
    bgTo: '#4A7C59',
  },
  {
    id: 2,
    name: 'Money Plant',
    score: 91,
    matchLabel: 'Strong Match',
    reason: 'Nearly indestructible. Perfect for forgetful growers in any light condition.',
    tagline: 'Tolerates neglect, thrives in low to medium light',
    why: 'One of the most forgiving plants for apartments. Grows in water or soil, tolerates dim rooms, and rarely needs attention.',
    difficulty: 'Very Easy',
    water: 'Once a week',
    sunlight: 'Low to medium',
    potSize: 'Any size',
    growth: 'Trailing vine',
    lifespan: '10+ years',
    dos: [
      'Let soil dry between waterings',
      'Wipe leaves occasionally',
      'Can grow in a bottle of water',
    ],
    donts: [
      'Don\'t place in harsh afternoon sun',
      'Avoid standing water in pot base',
      'Don\'t over-fertilise',
    ],
    grower: 1,
    fitScores: { climate: 'green', sunlight: 'green', care: 'green', space: 'green' },
    bgFrom: '#1A4731',
    bgTo: '#3B6E44',
  },
  {
    id: 3,
    name: 'Aloe Vera',
    score: 88,
    matchLabel: 'Strong Match',
    reason: 'Medicinal, drought-tolerant, thrives with neglect.',
    tagline: 'Medicinal powerhouse, needs almost no care',
    why: 'Aloe vera is as useful as it is easy. A sunny balcony or windowsill is all it needs. Gel from the leaves has everyday medicinal uses.',
    difficulty: 'Easy',
    water: 'Every 2–3 weeks',
    sunlight: 'Medium to high',
    potSize: '6 inch, terracotta',
    growth: 'Rosette cluster',
    lifespan: '5+ years',
    dos: [
      'Plant in terracotta for drainage',
      'Water only when soil is fully dry',
      'Give bright indirect light',
    ],
    donts: [
      'Never overwater',
      'Don\'t plant in regular soil without sand',
      'Avoid shade — it becomes leggy',
    ],
    grower: 2,
    fitScores: { climate: 'green', sunlight: 'yellow', care: 'green', space: 'green' },
    bgFrom: '#3D5A2D',
    bgTo: '#5C7A44',
  },
  {
    id: 4,
    name: 'Snake Plant',
    score: 85,
    matchLabel: 'Good Match',
    reason: 'Air-purifying, thrives in low light, extremely low water needs.',
    tagline: 'Air purifier that survives almost any condition',
    why: 'The snake plant is a champion of indoor gardening. It tolerates low light, irregular watering, and temperature variation — ideal for busy households.',
    difficulty: 'Very Easy',
    water: 'Every 2–6 weeks',
    sunlight: 'Very low to medium',
    potSize: '8 inch',
    growth: 'Upright sword leaves',
    lifespan: '10+ years',
    dos: [
      'Water sparingly, especially in winter',
      'Can stay in the same pot for years',
      'Good for bedrooms — releases oxygen at night',
    ],
    donts: [
      'Never let roots sit in water',
      'Don\'t move frequently',
      'Avoid cold, draughty windows',
    ],
    grower: 3,
    fitScores: { climate: 'green', sunlight: 'green', care: 'green', space: 'yellow' },
    bgFrom: '#2A4A35',
    bgTo: '#3B6E44',
  },
  {
    id: 5,
    name: 'Curry Leaf Plant',
    score: 79,
    matchLabel: 'Good Match',
    reason: 'Kitchen essential, does well in medium sun on balconies.',
    tagline: 'Kitchen essential, rich aroma, easy to maintain',
    why: 'The curry leaf plant is invaluable in a Bengali kitchen. It needs more sun than most indoor plants, making it ideal for south or west-facing balconies.',
    difficulty: 'Moderate',
    water: '3 times a week',
    sunlight: 'Full to partial sun',
    potSize: '10–12 inch',
    growth: 'Small tree',
    lifespan: 'Many years',
    dos: [
      'Feed with diluted rice-wash water weekly',
      'Prune regularly to keep bushy',
      'Give at least 4 hours of direct sun',
    ],
    donts: [
      'Don\'t keep fully indoors',
      'Avoid waterlogging',
      'Don\'t harvest all leaves at once',
    ],
    grower: 0,
    fitScores: { climate: 'green', sunlight: 'yellow', care: 'yellow', space: 'green' },
    bgFrom: '#4A3D1A',
    bgTo: '#7A6A2A',
  },
];

export const NOT_RECOMMENDED = [
  { name: 'Mango Tree', reason: 'Needs open ground, not suitable for pots' },
  { name: 'Sunflower', reason: 'Requires all-day direct sun' },
  { name: 'Watermelon', reason: 'Needs ground space and intensive care' },
];

export const CITIES = [
  'Delhi', 'Mumbai', 'Kolkata', 'Chennai', 'Bengaluru',
  'Hyderabad', 'Ahmedabad', 'Pune', 'Guwahati', 'Jaipur',
  'Lucknow', 'Kochi',
];

export const CLIMATE_ZONES = [
  'Tropical Wet',
  'Tropical Dry',
  'Semi-Arid',
  'Arid',
  'Humid Subtropical',
  'Highland / Hilly',
];

export const SOIL_TYPES = [
  'Sandy', 'Clay', 'Loamy', 'Red Soil', 'Black Soil', "I don't know",
];

export const SPACE_OPTIONS = [
  'Apartment / Flat',
  'House with Balcony or Terrace',
  'Open Garden',
  'Farm or Agricultural Land',
];

export const SUNLIGHT_OPTIONS = [
  { label: 'Mostly shade', desc: 'No direct sun at all' },
  { label: 'Indirect light', desc: 'Bright but no direct sun' },
  { label: 'Partial sun', desc: '3 to 4 hours of direct light' },
  { label: 'Good sun', desc: '5 to 6 hours of direct light' },
  { label: 'Full sun', desc: 'All-day direct sunlight' },
];

export const CARE_OPTIONS = [
  'I often forget to water',
  'I can water once or twice a week',
  'I can give 10–15 minutes daily',
  'I actively enjoy plant care',
];

export const PLANT_PREFS = [
  'Flowers', 'Fruits', 'Vegetables', 'Herbs',
  'Indoor Plants', 'Fragrant Plants', 'Climbers',
];

export const LOADING_STEPS = [
  { text: 'Analysing your location...', sub: 'Matching climate conditions' },
  { text: 'Checking plant compatibility...', sub: 'Filtering by your space and light' },
  { text: 'Calculating care match...', sub: 'Almost there' },
  { text: 'Preparing your report...', sub: 'Found your best matches' },
];
