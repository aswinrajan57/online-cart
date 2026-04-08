import { ShoppingItem, Cart } from './types';

export const MOCK_ITEMS: ShoppingItem[] = [
  {
    id: '1',
    name: 'Organic Avocados (3pk)',
    price: 4.99,
    category: 'Groceries',
    retailer: 'Whole Foods',
    image: 'https://picsum.photos/seed/avocado/200/200',
  },
  {
    id: '2',
    name: 'Wireless Noise Cancelling Headphones',
    price: 299.99,
    category: 'Tech',
    retailer: 'Amazon',
    image: 'https://picsum.photos/seed/headphones/200/200',
  },
  {
    id: '3',
    name: 'Mechanical Keyboard (RGB)',
    price: 129.50,
    category: 'Tech',
    retailer: 'Best Buy',
    image: 'https://picsum.photos/seed/keyboard/200/200',
  },
  {
    id: '4',
    name: 'Scented Candle - Lavender',
    price: 18.00,
    category: 'Gifts',
    retailer: 'Target',
    image: 'https://picsum.photos/seed/candle/200/200',
  },
  {
    id: '5',
    name: 'Espresso Machine',
    price: 549.00,
    category: 'Home',
    retailer: 'Amazon',
    image: 'https://picsum.photos/seed/espresso/200/200',
  },
  {
    id: '6',
    name: 'Cotton T-Shirt (White)',
    price: 25.00,
    category: 'Apparel',
    retailer: 'Uniqlo',
    image: 'https://picsum.photos/seed/tshirt/200/200',
  },
  {
    id: '7',
    name: 'Organic Avocados (3pk)',
    price: 5.49,
    category: 'Groceries',
    retailer: 'Trader Joes',
    image: 'https://picsum.photos/seed/avocado/200/200',
  },
];

export const INITIAL_CARTS: Cart[] = [
  {
    id: 'cart-1',
    name: 'Weekly Groceries',
    items: [MOCK_ITEMS[0], MOCK_ITEMS[6]],
  },
  {
    id: 'cart-2',
    name: 'Tech Upgrade',
    items: [MOCK_ITEMS[1], MOCK_ITEMS[2]],
  },
  {
    id: 'cart-3',
    name: 'Gift Ideas',
    items: [MOCK_ITEMS[3]],
  },
];

export const TAX_RATE = 0.08;
