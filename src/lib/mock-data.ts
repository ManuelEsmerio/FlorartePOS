import type { Product, Staff, FlowerStem } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImageData = (id: string) => {
    const imageData = PlaceHolderImages.find(img => img.id === id);
    if (!imageData) {
        // Fallback for safety
        const fallback = PlaceHolderImages.find(img => img.id === 'custom_arrangement')!;
        return { imageUrl: fallback.imageUrl, imageHint: fallback.imageHint };
    }
    return { imageUrl: imageData.imageUrl, imageHint: imageData.imageHint };
}

export const mockProducts: Product[] = [
  { id: 'prod_001', name: 'Ramo de 12 Rosas Rojas', price: 750, ...getImageData('prod_001'), category: 'Ramos', occasion: 'Amor', stock: 50, status: 'active' },
  { id: 'prod_002', name: 'Bouquet de Tulipanes', price: 600, ...getImageData('prod_002'), category: 'Ramos', occasion: 'Amistad', stock: 30, status: 'active' },
  { id: 'prod_003', name: 'Arreglo de Girasoles', price: 850, ...getImageData('prod_003'), category: 'Arreglos', occasion: 'Cumpleaños', stock: 25, status: 'active' },
  { id: 'prod_004', name: 'Orquídea Phalaenopsis', price: 950, ...getImageData('prod_004'), category: 'Plantas', stock: 15, status: 'active' },
  { id: 'prod_005', name: 'Oso de Peluche Grande', price: 500, ...getImageData('prod_005'), category: 'Peluches', stock: 40, status: 'active' },
  { id: 'prod_006', name: 'Arreglo Romance', price: 1200, ...getImageData('prod_006'), category: 'Arreglos', occasion: 'Aniversario', stock: 10, status: 'active' },
  { id: 'prod_007', name: 'Caja de Chocolates', price: 250, ...getImageData('prod_007'), category: 'Extras', stock: 100, status: 'active' },
  { id: 'prod_008', name: 'Globo "Feliz Día"', price: 150, ...getImageData('prod_008'), category: 'Extras', occasion: 'Cumpleaños', stock: 80, status: 'active' },
];

export const mockStems: FlowerStem[] = [
    { id: 'stem_001', name: 'Rosa Explorer Roja', price: 4.50, ...getImageData('asst_rose_explorer'), category: 'Rosa', stock: 102 },
    { id: 'stem_002', name: 'Peonia Sarah Bernhardt', price: 8.95, ...getImageData('asst_peony'), category: 'Peonia', stock: 24 },
    { id: 'stem_003', name: 'Eucalipto Silver Dollar', price: 2.90, ...getImageData('asst_eucalyptus'), category: 'Follaje', stock: 88 },
    { id: 'stem_004', name: 'Lirio Calla Blanco', price: 3.25, ...getImageData('asst_calla_lily'), category: 'Lirio', stock: 8 },
    { id: 'stem_005', name: 'Hortensia Mixta', price: 6.75, ...getImageData('asst_hydrangea'), category: 'Hortensia', stock: 36 },
    { id: 'stem_006', name: 'Florero Cerámica Blanco', price: 18.00, ...getImageData('asst_vase'), category: 'Base', stock: 20 },
];

export const mockStaff: Staff[] = [
  { id: 'staff_01', name: 'Ana Gómez', role: 'Vendedor', pin: '1234', ...getImageData('avatar_01'), status: 'active' },
  { id: 'staff_02', name: 'Carlos Ruiz', role: 'Vendedor', pin: '5678', ...getImageData('avatar_02'), status: 'active' },
  { id: 'staff_03', name: 'Sofía Castro', role: 'Gerente', pin: '1111', ...getImageData('avatar_03'), status: 'inactive' },
];

export const mockAdmin = {
    id: 'admin_01',
    email: 'admin@florarte.com',
    password: 'password',
    name: 'Admin Florarte',
    ...getImageData('avatar_admin')
};
