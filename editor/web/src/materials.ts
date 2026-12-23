/** Floor finishes. Ids match the Zone Configurator, so imported rooms keep theirs. */
export const MATERIALS: Array<{ id: string; label: string; color: string | null }> = [
  { id: 'none', label: 'Plain', color: null },
  { id: 'wood-oak', label: 'Oak', color: '#C9A66B' },
  { id: 'wood-walnut', label: 'Walnut', color: '#5D4037' },
  { id: 'wood-cherry', label: 'Cherry', color: '#8B4513' },
  { id: 'wood-ash', label: 'Ash', color: '#E8DCC8' },
  { id: 'wood-mahogany', label: 'Mahogany', color: '#4A2020' },
  { id: 'wood-herringbone', label: 'Herringbone', color: '#B8956E' },
  { id: 'carpet-beige', label: 'Beige Carpet', color: '#D9C8B0' },
  { id: 'carpet-gray', label: 'Gray Carpet', color: '#9E9E9E' },
  { id: 'carpet-charcoal', label: 'Charcoal Carpet', color: '#4A4A4A' },
  { id: 'carpet-navy', label: 'Navy Carpet', color: '#2C3E50' },
  { id: 'carpet-burgundy', label: 'Burgundy Carpet', color: '#722F37' },
  { id: 'tile-white', label: 'White Tile', color: '#F5F5F5' },
  { id: 'tile-gray', label: 'Gray Tile', color: '#B0B0B0' },
  { id: 'tile-terracotta', label: 'Terracotta', color: '#C45A35' },
  { id: 'marble-white', label: 'White Marble', color: '#F0EDE8' },
  { id: 'marble-black', label: 'Black Marble', color: '#2A2A2A' },
  { id: 'slate', label: 'Slate', color: '#4A5568' },
  { id: 'concrete', label: 'Concrete', color: '#9CA3AF' },
  { id: 'vinyl-light', label: 'Light Vinyl', color: '#E5D9C9' },
];

const colors = new Map(MATERIALS.map((m) => [m.id, m.color]));

export const materialColor = (id: string): string | null => colors.get(id) ?? null;
