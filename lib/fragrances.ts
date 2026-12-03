export type Fragrance = {
  id?: string;
  name: string;
  slug: string;
  index: string;
  tagline: string;
  description: string;
  top: string[];
  heart: string[];
  base: string[];
  palette: [string, string, string];
  bottle: string;
  background: string;
  particles: string;
  price: number;
  stock: number;
};

export const fragrances: Fragrance[] = [
  { name: 'Rose Éternelle', slug: 'rose-eternelle', index: '01', tagline: 'A bloom suspended in time.', description: 'A rose at first light — velvety, luminous, and impossibly close to the skin.', top: ['Pink pepper', 'Lychee'], heart: ['Damask rose', 'Peony'], base: ['Burgundy woods', 'Musk'], palette: ['#e7a3a7', '#6f1f36', '#f6dfd7'], bottle: '/bottles/rose-eternelle.png', background: '/backgrounds/rose-eternelle.jpg', particles: '/particles/rose-eternelle.png', price: 180, stock: 25 },
  { name: 'Ocean Mist', slug: 'ocean-mist', index: '02', tagline: 'The horizon, made intimate.', description: 'Mineral air and cool water meet in a transparent, salt-kissed composition.', top: ['Bergamot', 'Sea spray'], heart: ['Water lily', 'Marine accord'], base: ['Driftwood', 'White musk'], palette: ['#8fd9db', '#063d55', '#d8f3ee'], bottle: '/bottles/ocean-mist.png', background: '/backgrounds/ocean-mist.jpg', particles: '/particles/ocean-mist.png', price: 165, stock: 25 },
  { name: 'Golden Amber', slug: 'golden-amber', index: '03', tagline: 'Light, captured in resin.', description: 'A honeyed trail of amber and warm skin, deepened by curling gold smoke.', top: ['Saffron', 'Mandarin'], heart: ['Amber resin', 'Labdanum'], base: ['Cognac woods', 'Vanilla'], palette: ['#d9a83b', '#7b421f', '#f3d58a'], bottle: '/bottles/golden-amber.png', background: '/backgrounds/golden-amber.jpg', particles: '/particles/golden-amber.png', price: 195, stock: 25 },
  { name: 'Velvet Oud', slug: 'velvet-oud', index: '04', tagline: 'Darkness, tailored to the skin.', description: 'Smoked woods, bronze light, and a slow-burning pulse of incense.', top: ['Black pepper', 'Cardamom'], heart: ['Oud', 'Incense'], base: ['Dark wood', 'Leather'], palette: ['#171515', '#9a673f', '#d4ae83'], bottle: '/bottles/velvet-oud.png', background: '/backgrounds/velvet-oud.jpg', particles: '/particles/velvet-oud.png', price: 240, stock: 25 },
  { name: 'Citrus Soleil', slug: 'citrus-soleil', index: '05', tagline: 'A day that begins in gold.', description: 'Bright citrus peel and green leaves, cut through with warm, sunlit air.', top: ['Lemon zest', 'Blood orange'], heart: ['Neroli', 'Petitgrain'], base: ['Cedar', 'Vetiver'], palette: ['#efc841', '#e87f24', '#214b35'], bottle: '/bottles/citrus-soleil.png', background: '/backgrounds/citrus-soleil.jpg', particles: '/particles/citrus-soleil.png', price: 150, stock: 25 },
  { name: 'Jardin Secret', slug: 'jardin-secret', index: '06', tagline: 'Where green remembers ivory.', description: 'A hidden garden in the mist — jasmine, crushed leaves, and warm pollen.', top: ['Green mandarin', 'Leaf'], heart: ['Jasmine sambac', 'Iris'], base: ['Moss', 'Soft woods'], palette: ['#174f3b', '#dfe9d8', '#a9c99a'], bottle: '/bottles/jardin-secret.png', background: '/backgrounds/jardin-secret.jpg', particles: '/particles/jardin-secret.png', price: 175, stock: 25 }
];
