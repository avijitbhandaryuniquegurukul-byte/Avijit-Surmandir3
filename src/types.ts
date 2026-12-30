export type Language = 'bn' | 'en' | 'hi';

export interface Product {
  id: string;
  name: {
    bn: string;
    en: string;
    hi: string;
  };
  category: string;
  categoryId: string;
  image: string;
  shortDesc: {
    bn: string;
    en: string;
    hi: string;
  };
  detailedDesc: {
    bn: string;
    en: string;
    hi: string;
  };
  price?: number; // Optional. If undefined, show "দাম জানতে যোগাযোগ করুন"
  hasConfirmedPrice: boolean;
  availability: 'in_stock' | 'made_to_order' | 'custom_craft';
  specifications: {
    wood?: { bn: string; en: string; hi: string };
    strings?: string;
    fretboard?: { bn: string; en: string; hi: string };
    craftsman?: { bn: string; en: string; hi: string };
    origin?: { bn: string; en: string; hi: string };
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: {
    bn: string;
    en: string;
    hi: string;
  };
  description: {
    bn: string;
    en: string;
    hi: string;
  };
  image: string;
  count: number;
}
