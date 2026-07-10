// Fleet data — kept editable and separate from the UI. Image paths point to
// /cars/*.jpg (added later); until real photos exist, CarCard renders a
// category placeholder so nothing shows as a broken image.

export interface Car {
  id: string;
  name: string; // "Chevrolet Joy Mecánico"
  category: 'economico' | 'sedan' | 'suv' | 'camioneta' | 'premium';
  transmission: 'mecanico' | 'automatico';
  image: string; // path to the image
  highlight?: string; // short advantage, e.g. "Sin pico y placa" (optional)
  featured?: boolean; // highlight in the grid
}

export const cars: Car[] = [
  { id: 'chevrolet-joy',   name: 'Chevrolet Joy Mecánico',               category: 'economico', transmission: 'mecanico',   image: '/cars/chevrolet-joy.jpg' },
  { id: 'chevrolet-spark', name: 'Chevrolet Spark GT',                   category: 'economico', transmission: 'mecanico',   image: '/cars/spark-gt.jpg' },
  { id: 'renault-logan',   name: 'Renault Logan Automático',             category: 'sedan',     transmission: 'automatico', image: '/cars/renault-logan.jpg' },
  { id: 'mazda-3',         name: 'Mazda 3 Automático',                   category: 'sedan',     transmission: 'automatico', image: '/cars/mazda-3.jpg' },
  { id: 'kia-picanto-mec', name: 'Kia Picanto Mecánico',                 category: 'economico', transmission: 'mecanico',   image: '/cars/kia-picanto-mec.png' },
  { id: 'kia-picanto-aut', name: 'Kia Picanto Automático',               category: 'economico', transmission: 'automatico', image: '/cars/kia-picanto-aut.png' },
  { id: 'nissan-versa',    name: 'Nissan Versa Automático',              category: 'sedan',     transmission: 'automatico', image: '/cars/nissan-versa.jpg' },
  { id: 'renault-stepway', name: 'Camioneta Renault Stepway Automático', category: 'camioneta', transmission: 'automatico', image: '/cars/renault-stepway.png' },
  { id: 'onix-aut',        name: 'Onix Automático',                      category: 'sedan',     transmission: 'automatico', image: '/cars/onix-aut.png' },
  { id: 'onix-mec',        name: 'Onix Mecánico',                        category: 'sedan',     transmission: 'mecanico',   image: '/cars/onix-mec.png' },
  { id: 'toyota-fortuner', name: 'Toyota Fortuner Automática',           category: 'suv',       transmission: 'automatico', image: '/cars/toyota-fortuner.jpg', featured: true },
  { id: 'vw-tcross',       name: 'Volkswagen T-Cross Automático',        category: 'suv',       transmission: 'automatico', image: '/cars/vw-tcross.png' },
  { id: 'mazda-2',         name: 'Mazda 2 Automático',                   category: 'economico', transmission: 'automatico', image: '/cars/mazda-2.jpg' },
  { id: 'suzuki-vitara',   name: 'Suzuki Grand Vitara Híbrida',          category: 'suv',       transmission: 'automatico', image: '/cars/suzuki-vitara.jpg', highlight: 'Sin pico y placa', featured: true },
  { id: 'range-rover',     name: 'Range Rover',                          category: 'premium',   transmission: 'automatico', image: '/cars/range-rover.png', featured: true },
  { id: 'vw-gol',          name: 'Volkswagen Gol Mecánico',              category: 'economico', transmission: 'mecanico',   image: '/cars/vw-gol.png' },
];

// Spanish display labels for filters and badges.
export const categoryLabels: Record<Car['category'], string> = {
  economico: 'Económico',
  sedan: 'Sedán',
  suv: 'SUV',
  camioneta: 'Camioneta',
  premium: 'Premium',
};

export const transmissionLabels: Record<Car['transmission'], string> = {
  mecanico: 'Mecánico',
  automatico: 'Automático',
};
