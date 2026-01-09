
export interface Product {
  id: string;
  name: string;
  category: 'Cakes' | 'Pastries' | 'Desserts';
  price: number;
  description: string;
  image: string;
  isBestseller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  tag: string;
}

export interface MerchantUser {
  username: string;
  role: 'admin';
}

export interface SalesReport {
  totalRevenue: number;
  totalOrders: number;
  popularItem: string;
  monthlyGrowth: number;
}
