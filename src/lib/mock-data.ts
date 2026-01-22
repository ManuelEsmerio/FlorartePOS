import type { Product, Staff, FlowerStem, ExtraItem } from './types';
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
  { id: 'prod_009', name: 'Corona Fúnebre Clásica', price: 2500, ...getImageData('prod_009'), category: 'Arreglos', occasion: 'Condolencias', stock: 10, status: 'active' },
  { id: 'prod_010', name: 'Canasta Frutal', price: 950, ...getImageData('prod_010'), category: 'Arreglos', occasion: 'Mejórate Pronto', stock: 15, status: 'active' },
  { id: 'prod_011', name: 'Ramo de Lirios Blancos', price: 700, ...getImageData('prod_011'), category: 'Ramos', occasion: 'Condolencias', stock: 20, status: 'active' },
  { id: 'prod_012', name: 'Arreglo 100 Rosas Rojas', price: 4500, ...getImageData('prod_012'), category: 'Arreglos', occasion: 'Amor', stock: 5, status: 'active' },
  { id: 'prod_013', name: 'Ramo de Gerberas', price: 550, ...getImageData('prod_013'), category: 'Ramos', occasion: 'Amistad', stock: 30, status: 'active' },
  { id: 'prod_014', name: 'Terrario de Suculentas', price: 800, ...getImageData('prod_014'), category: 'Plantas', stock: 25, status: 'active' },
  { id: 'prod_015', name: 'Arreglo Feliz Cumpleaños', price: 900, ...getImageData('prod_015'), category: 'Arreglos', occasion: 'Cumpleaños', stock: 20, status: 'active' },
  { id: 'prod_016', name: 'Ramo de Peonias Rosadas', price: 1500, ...getImageData('prod_016'), category: 'Ramos', occasion: 'Amor', stock: 10, status: 'active' },
  { id: 'prod_017', name: 'Arreglo "Es Niño"', price: 850, ...getImageData('prod_017'), category: 'Arreglos', occasion: 'Nacimiento', stock: 15, status: 'active' },
  { id: 'prod_018', name: 'Arreglo "Es Niña"', price: 850, ...getImageData('prod_018'), category: 'Arreglos', occasion: 'Nacimiento', stock: 15, status: 'active' },
  { id: 'prod_019', name: 'Corona de Aniversario', price: 1800, ...getImageData('prod_019'), category: 'Arreglos', occasion: 'Aniversario', stock: 8, status: 'active' },
  { id: 'prod_020', name: 'Ramo de Graduación', price: 750, ...getImageData('prod_020'), category: 'Ramos', occasion: 'Graduación', stock: 18, status: 'active' },
  { id: 'prod_021', name: 'Corazón de Rosas', price: 1600, ...getImageData('prod_021'), category: 'Arreglos', occasion: 'Amor', stock: 12, status: 'active' },
  { id: 'prod_022', name: 'Planta de Lavanda', price: 450, ...getImageData('prod_022'), category: 'Plantas', stock: 30, status: 'active' },
  { id: 'prod_023', name: 'Ramo Tulipanes Amarillos', price: 650, ...getImageData('prod_023'), category: 'Ramos', occasion: 'Amistad', stock: 22, status: 'active' },
  { id: 'prod_024', name: 'Arreglo Orquídeas y Lirios', price: 1300, ...getImageData('prod_024'), category: 'Arreglos', stock: 10, status: 'active' },
  { id: 'prod_025', name: 'Caja de Rosas Eternas', price: 2200, ...getImageData('prod_025'), category: 'Arreglos', occasion: 'Aniversario', stock: 15, status: 'active' },
  { id: 'prod_026', name: 'Peluche de Unicornio', price: 600, ...getImageData('prod_026'), category: 'Peluches', stock: 25, status: 'active' },
  { id: 'prod_027', name: 'Vino y Flores', price: 1100, ...getImageData('prod_027'), category: 'Extras', occasion: 'Aniversario', stock: 20, status: 'active' },
  { id: 'prod_028', name: 'Cruz Fúnebre', price: 2100, ...getImageData('prod_028'), category: 'Arreglos', occasion: 'Condolencias', stock: 10, status: 'active' },
  { id: 'prod_029', name: 'Árbol Bonsai', price: 1400, ...getImageData('prod_029'), category: 'Plantas', stock: 8, status: 'active' },
  { id: 'prod_030', name: 'Ramo de Margaritas', price: 450, ...getImageData('prod_030'), category: 'Ramos', occasion: 'Amistad', stock: 40, status: 'active' },
  { id: 'prod_031', name: 'Arreglo Tropical', price: 1150, ...getImageData('prod_031'), category: 'Arreglos', stock: 12, status: 'active' },
  { id: 'prod_032', name: 'Globo "Mejórate Pronto"', price: 200, ...getImageData('prod_032'), category: 'Extras', occasion: 'Mejórate Pronto', stock: 50, status: 'active' },
  { id: 'prod_033', name: 'Ramo de Claveles', price: 400, ...getImageData('prod_033'), category: 'Ramos', stock: 35, status: 'active' },
  { id: 'prod_034', name: 'Arreglo Floral de Lujo', price: 3500, ...getImageData('prod_034'), category: 'Arreglos', occasion: 'Aniversario', stock: 7, status: 'active' },
  { id: 'prod_035', name: 'Planta Sansevieria', price: 650, ...getImageData('prod_035'), category: 'Plantas', stock: 20, status: 'active' },
  { id: 'prod_036', name: 'Osito de Peluche Chico', price: 300, ...getImageData('prod_036'), category: 'Peluches', stock: 30, status: 'active' },
  { id: 'prod_037', name: 'Arreglo 50 Rosas', price: 2500, ...getImageData('prod_037'), category: 'Arreglos', occasion: 'Amor', stock: 8, status: 'active' },
  { id: 'prod_038', name: 'Canasta de Condolencias', price: 1300, ...getImageData('prod_038'), category: 'Arreglos', occasion: 'Condolencias', stock: 10, status: 'active' },
  { id: 'prod_039', name: 'Ramo de Alstroemerias', price: 500, ...getImageData('prod_039'), category: 'Ramos', occasion: 'Amistad', stock: 25, status: 'active' },
  { id: 'prod_040', name: 'Centro de Mesa Floral', price: 950, ...getImageData('prod_040'), category: 'Arreglos', stock: 15, status: 'active' },
];

export const mockStems: FlowerStem[] = [
    { id: 'stem_001', name: 'Rosa Explorer Roja', price: 4.50, ...getImageData('asst_rose_explorer'), category: 'Rosa', stock: 102 },
    { id: 'stem_002', name: 'Peonia Sarah Bernhardt', price: 8.95, ...getImageData('asst_peony'), category: 'Peonia', stock: 24 },
    { id: 'stem_003', name: 'Eucalipto Silver Dollar', price: 2.90, ...getImageData('asst_eucalyptus'), category: 'Follaje', stock: 88 },
    { id: 'stem_004', name: 'Lirio Calla Blanco', price: 3.25, ...getImageData('asst_calla_lily'), category: 'Lirio', stock: 8 },
    { id: 'stem_005', name: 'Hortensia Mixta', price: 6.75, ...getImageData('asst_hydrangea'), category: 'Hortensia', stock: 36 },
    { id: 'stem_006', name: 'Florero Cerámica Blanco', price: 18.00, ...getImageData('asst_vase'), category: 'Base', stock: 20 },
];

export const mockExtras: ExtraItem[] = [
  { id: 'extra_01', name: 'Listón Satinado', description: 'Varios Colores', price: 3.50, ...getImageData('asst_ribbon') },
  { id: 'extra_02', name: 'Globo Metálico', description: 'Temático 18"', price: 9.00, ...getImageData('asst_balloon') },
  { id: 'extra_03', name: 'Tarjeta Dedicatoria', description: 'Papel Premium', price: 5.00, ...getImageData('asst_card') },
  { id: 'extra_04', name: 'Caja Chocolate', description: 'Artesanal (8pzs)', price: 15.50, ...getImageData('asst_chocolates') },
  { id: 'extra_05', name: 'Jarrón de Vidrio', description: 'Cristal Tallado', price: 25.00, ...getImageData('asst_glass_vase') },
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
