
import { Product, Review, GalleryImage } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Vanilla Celebration Cake',
    category: 'Cakes',
    price: 400,
    description: 'Classic, moist vanilla sponge layered with silky cream.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800',
    isBestseller: true
  },
  {
    id: '2',
    name: 'Pineapple Pastry',
    category: 'Pastries',
    price: 85,
    description: 'Light and airy pastry with fresh pineapple chunks and whipped cream.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
    isBestseller: true
  },
  {
    id: '3',
    name: 'Black Forest Pastry',
    category: 'Pastries',
    price: 95,
    description: 'Rich chocolate sponge with cherries and whipped cream.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Alphonso Mango Pastry',
    category: 'Pastries',
    price: 110,
    description: 'Seasonal delight with real Alphonso mango pulp.',
    image: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&q=80&w=800',
    isBestseller: true
  },
  {
    id: '5',
    name: 'Classic Cheesecake',
    category: 'Desserts',
    price: 150,
    description: 'New York style creamy baked cheesecake on a graham cracker crust.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Red Velvet Cake',
    category: 'Cakes',
    price: 550,
    description: 'Vibrant red sponge with premium cream cheese frosting.',
    image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '7',
    name: 'Chocolate Truffle Pastry',
    category: 'Pastries',
    price: 120,
    description: 'Decadent dark chocolate ganache between soft sponge layers.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Anjali Sharma',
    rating: 5,
    comment: 'Exceptional service with timely delivery. The Vanilla cake was so soft!',
    date: '2 days ago'
  },
  {
    id: 'r2',
    author: 'Rahul Verma',
    rating: 5,
    comment: 'Loved the pineapple and Alphonso mango pastries. Highly recommended!',
    date: '1 week ago'
  },
  {
    id: 'r3',
    author: 'Priya K.',
    rating: 4,
    comment: 'Beautiful presentation and great taste. The cheesecake is a must-try.',
    date: '2 weeks ago'
  }
];

export const GALLERY: GalleryImage[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800', alt: 'Wedding Cake', tag: 'Celebration' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=800', alt: 'Pastry Selection', tag: 'Pastries' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1557925923-33b27f891f88?auto=format&fit=crop&q=80&w=800', alt: 'Birthday Cake', tag: 'Celebration' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1535254973040-607b474cb8c2?auto=format&fit=crop&q=80&w=800', alt: 'Cupcakes', tag: 'Desserts' },
  { id: 'g5', url: 'https://images.unsplash.com/photo-1519340333755-5672c7ec902c?auto=format&fit=crop&q=80&w=800', alt: 'Fruit Cake', tag: 'Cakes' },
  { id: 'g6', url: 'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=800', alt: 'Baking Process', tag: 'Kitchen' }
];

export const BUSINESS_DETAILS = {
  name: 'Just Cakes',
  rating: 4.7,
  reviewsCount: 274,
  address: '95, Chandra Layout Main Rd, near KFC, Chandra Layout, Stage 2, Bengaluru, Karnataka 560040',
  phone: '081056 08883',
  hours: 'Open daily · Closes at 11:00 PM',
  whatsapp: '918105608883'
};
