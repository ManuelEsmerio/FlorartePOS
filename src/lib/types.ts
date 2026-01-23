export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  category: string;
  occasion?: string;
  stock: number;
  status: 'active' | 'inactive';
}

export interface CatalogProduct {
  id: string;
  name: string;
  imageUrl: string;
  imageHint: string;
  category: string;
}

export interface FlowerStem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  category: 'Rosa' | 'Follaje' | 'Lirio' | 'Peonia' | 'Hortensia' | 'Base';
  stock: number;
}

export interface ExtraItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
}

export interface BaseItem {
  id: string;
  name: string;
  imageUrl: string;
  imageHint: string;
  category: 'Base';
}

export interface RecipeItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  imageHint: string;
  category: string;
}

export interface CustomOrderItem {
  id: string;
  name: string;
  price: number;
  components: RecipeItem[];
  notes?: string;
  imageUrl: string;
  imageHint: string;
  isCustom: true;
}

export type CartProduct = Product | CustomOrderItem;

export interface CartItem {
  product: CartProduct;
  quantity: number;
  id: string;
}

export interface Staff {
  id: string;
  name: string;
  role: 'Vendedor' | 'Gerente';
  pin: string;
  avatarUrl: string;
  imageHint: string;
  status: 'active' | 'inactive';
}

export interface Admin {
  id: string;
  userId: string;
  name: string;
  avatarUrl: string;
  imageHint: string;
}

export type User = (Omit<Staff, 'pin'> & { type: 'staff' }) | (Admin & { type: 'admin' });

export interface PettyCashItem {
  id: string;
  category: string;
  concept: string;
  authorizedBy: string;
  amount: number;
  date: string;
}

export interface Sale {
  id: string;
  folio: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  tax: number;
  paymentMethod: 'Efectivo' | 'Tarjeta' | 'Transferencia';
  cashReceived?: number;
  change?: number;
  date: string;
  staffId: string;
  staffName: string;
  terminalId: string;
  deliveryFee?: number;
}

export interface CashoutRecord {
  id: string;
  date: string;
  staffId: string;
  staffName: string;
  terminalId: string;
  totalSales: number;
  totalCash: number;
  totalCard: number;
  totalTransfer: number;
  pettyCashExpenses: number;
  pettyCashItems: PettyCashItem[];
  physicalCount: number;
  physicalCounts: Record<number, number>;
  difference: number;
  notes?: string;
}

export interface ArrangementDraft {
  baseItem: RecipeItem | null;
  flowerItems: RecipeItem[];
  extraItems: RecipeItem[];
}
