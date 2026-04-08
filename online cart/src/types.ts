export interface ShoppingItem {
  id: string;
  name: string;
  price: number;
  category: string;
  retailer: string;
  image: string;
}

export interface Cart {
  id: string;
  name: string;
  items: ShoppingItem[];
}

export type ComparisonMode = 'none' | 'duplicates' | 'price-diff';
