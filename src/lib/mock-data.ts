import type { Product, Staff, FlowerStem, ExtraItem, CatalogProduct, BaseItem } from './types';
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

export const catalogItems: CatalogProduct[] = [
  // Flores
  { id: 'cat_ramos', name: 'Ramos', category: 'Flores', ...getImageData('prod_001') },
  { id: 'cat_arreglos', name: 'Arreglos', category: 'Flores', ...getImageData('prod_006') },
  { id: 'cat_canastas', name: 'Canastas', category: 'Flores', ...getImageData('prod_010') },
  { id: 'cat_canastas_frutales', name: 'Canastas Frutales', category: 'Flores', ...getImageData('prod_010') },
  // Eventos
  { id: 'cat_ramo_novia', name: 'Ramo de Novia', category: 'Eventos', ...getImageData('ramo_novia') },
  { id: 'cat_ramo_quince', name: 'Ramo de Quinceañera', category: 'Eventos', ...getImageData('ramo_quince') },
  { id: 'cat_ramo_graduacion', name: 'Ramo de Graduación', category: 'Eventos', ...getImageData('ramo_graduacion') },
  { id: 'cat_arreglo_templo', name: 'Arreglo de Templo', category: 'Eventos', ...getImageData('arreglo_templo') },
  { id: 'cat_arreglo_foro', name: 'Arreglo de Foro', category: 'Eventos', ...getImageData('arreglo_foro') },
  { id: 'cat_arreglo_desfile', name: 'Arreglo de Desfile', category: 'Eventos', ...getImageData('arreglo_desfile') },
  { id: 'cat_arreglo_carro', name: 'Carro Alegórico', category: 'Eventos', ...getImageData('arreglo_carro') },
  { id: 'cat_arreglo_especial', name: 'Estructura Especial', category: 'Eventos', ...getImageData('arreglo_especial') },
  // Funerario
  { id: 'cat_pie_caja', name: 'Pie de Caja', category: 'Funerario', ...getImageData('prod_009') },
  { id: 'cat_corona', name: 'Corona Fúnebre', category: 'Funerario', ...getImageData('prod_009') },
  { id: 'cat_cubre_caja', name: 'Cubre Caja', category: 'Funerario', ...getImageData('prod_028') },
  { id: 'cat_cruz_funebre', name: 'Cruz Fúnebre', category: 'Funerario', ...getImageData('prod_028') },
  // Plantas
  { id: 'cat_plantas', name: 'Plantas', category: 'Plantas', ...getImageData('prod_004') },
  // Extras / Complementos
  { id: 'cat_globos', name: 'Globos', category: 'Extras / Complementos', ...getImageData('prod_008') },
  { id: 'cat_chocolates', name: 'Chocolates', category: 'Extras / Complementos', ...getImageData('prod_007') },
  { id: 'cat_peluches', name: 'Peluches', category: 'Extras / Complementos', ...getImageData('prod_005') },
  { id: 'cat_caja_regalo', name: 'Caja de Regalo', category: 'Extras / Complementos', ...getImageData('asst_card') },
  { id: 'cat_bolsa_regalo', name: 'Bolsa de Regalo', category: 'Extras / Complementos', ...getImageData('asst_card') },
  { id: 'cat_carteras', name: 'Carteras', category: 'Extras / Complementos', ...getImageData('custom_arrangement') },
  { id: 'cat_alcancias', name: 'Alcancías', category: 'Extras / Complementos', ...getImageData('custom_arrangement') },
  { id: 'cat_cremas', name: 'Cremas Corporales', category: 'Extras / Complementos', ...getImageData('custom_arrangement') },
  { id: 'cat_otros', name: 'Otros Extras', category: 'Extras / Complementos', ...getImageData('custom_arrangement') },
];

export const detailedMockProducts: Product[] = [
  { id: 'prod_001', name: 'Ramo de 12 Rosas Rojas', price: 750, ...getImageData('prod_001'), category: 'Ramos', occasion: 'Amor', stock: 50, status: 'active' },
  { id: 'prod_002', name: 'Bouquet de Tulipanes', price: 600, ...getImageData('prod_002'), category: 'Ramos', occasion: 'Amistad', stock: 30, status: 'active' },
  { id: 'prod_003', name: 'Arreglo de Girasoles', price: 850, ...getImageData('prod_003'), category: 'Arreglos', occasion: 'Cumpleaños', stock: 25, status: 'active' },
  { id: 'prod_004', name: 'Orquídea Phalaenopsis', price: 950, ...getImageData('prod_004'), category: 'Plantas', stock: 15, status: 'active' },
  { id: 'prod_005', name: 'Oso de Peluche Grande', price: 500, ...getImageData('prod_005'), category: 'Peluches', stock: 40, status: 'active' },
  { id: 'prod_006', name: 'Arreglo Romance', price: 1200, ...getImageData('prod_006'), category: 'Arreglos', occasion: 'Aniversario', stock: 10, status: 'active' },
  { id: 'prod_007', name: 'Caja de Chocolates', price: 250, ...getImageData('prod_007'), category: 'Extras', stock: 100, status: 'active' },
  { id: 'prod_008', name: 'Globo "Feliz Día"', price: 150, ...getImageData('prod_008'), category: 'Extras', occasion: 'Cumpleaños', stock: 80, status: 'active' },
  { id: 'prod_009', name: 'Corona Fúnebre Clásica', price: 2500, ...getImageData('prod_009'), category: 'Arreglos', occasion: 'Condolencias', stock: 10, status: 'active' },
];

export const mockStems: FlowerStem[] = [
    { id: 'stem_001', name: 'Rosa Explorer Roja', price: 4.50, ...getImageData('asst_rose_explorer'), category: 'Rosa', stock: 102 },
    { id: 'stem_002', name: 'Peonia Sarah Bernhardt', price: 8.95, ...getImageData('asst_peony'), category: 'Peonia', stock: 24 },
    { id: 'stem_003', name: 'Eucalipto Silver Dollar', price: 2.90, ...getImageData('asst_eucalyptus'), category: 'Follaje', stock: 88 },
    { id: 'stem_004', name: 'Lirio Calla Blanco', price: 3.25, ...getImageData('asst_calla_lily'), category: 'Lirio', stock: 8 },
    { id: 'stem_005', name: 'Hortensia Mixta', price: 6.75, ...getImageData('asst_hydrangea'), category: 'Hortensia', stock: 36 },
    { id: 'stem_006', name: 'Florero Cerámica Blanco', price: 18.00, ...getImageData('asst_vase'), category: 'Base', stock: 20 },
];

export const mockBases: BaseItem[] = [
  { id: 'base_01', name: 'Base de Cerámica', ...getImageData('base_ceramic'), category: 'Base' },
  { id: 'base_02', name: 'Base de Madera', ...getImageData('base_wood'), category: 'Base' },
  { id: 'base_03', name: 'Base de Plástico', ...getImageData('base_plastic'), category: 'Base' },
  { id: 'base_04', name: 'Florero de Vidrio', ...getImageData('base_glass'), category: 'Base' },
  { id: 'base_05', name: 'Canasta de Mimbre', ...getImageData('base_basket'), category: 'Base' },
];

export const mockNewExtras: ExtraItem[] = [
  { id: 'extra_01', name: 'Papel Decorativo', description: 'Pliego de papel', price: 0, ...getImageData('extra_paper') },
  { id: 'extra_02', name: 'Moño de Regalo', description: 'Lazo decorativo', price: 0, ...getImageData('extra_bow') },
  { id: 'extra_03', name: 'Mariposas Decorativas', description: 'Set de 3', price: 0, ...getImageData('extra_butterflies') },
  { id: 'extra_04', name: 'Chocolates', description: 'Caja de 8 pzs', price: 0, ...getImageData('asst_chocolates') },
  { id: 'extra_05', name: 'Globo Metálico', description: 'Temático 18"', price: 0, ...getImageData('asst_balloon') },
  { id: 'extra_06', name: 'Tarjeta Dedicatoria', description: 'Papel Premium', price: 0, ...getImageData('asst_card') },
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
