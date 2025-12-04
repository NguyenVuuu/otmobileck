// Product interface
export interface Product {
  id: string;
  name: string;
  price: number;
  img: string;
  category: string;
}

// Cart item interface
export interface CartItem {
  product: Product;
  quantity: number;
}

// Category options
export const CATEGORIES = [
  'Sách giáo khoa',
  'Sách văn học',
  'Sách kinh tế',
  'Sách kỹ năng',
  'Sách thiếu nhi',
  'Sách ngoại ngữ',
];

// API URL
export const API_URL = 'https://68313f9b6205ab0d6c3bb08b.mockapi.io/api/products';

