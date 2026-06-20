import { Product, Category } from '../types';

export const categories: Category[] = [
  { id: 'all', name: 'All Flowers', count: 12 },
  { id: 'roses', name: 'Roses', count: 3 },
  { id: 'lilies', name: 'Lilies', count: 3 },
  { id: 'tulips', name: 'Tulips', count: 2 },
  { id: 'orchids', name: 'Orchids', count: 2 },
  { id: 'mixed', name: 'Mixed Bouquets', count: 2 },
];

// Verified reliable flower image URLs from Unsplash
const ROSE_IMAGES = [
  'https://images.unsplash.com/photo-1681253279503-dc26b2ad87d3?w=600&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1709099158463-cae636593236?w=600&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1746155364154-930aae912ef1?w=600&h=400&fit=crop&auto=format',
];

const LILY_IMAGES = [
  'https://images.unsplash.com/photo-1621154089496-ba8c17a77486?w=600&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1501973931234-5ac2964cd94a?w=600&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1580595999172-787970a962d8?w=600&h=400&fit=crop&auto=format',
];

const TULIP_IMAGES = [
  'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1774457894652-eaccf2b57f35?w=600&h=400&fit=crop&auto=format',
];

const ORCHID_IMAGES = [
  'https://images.unsplash.com/photo-1773733675497-7844d1cd6845?w=600&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1770057729015-e296c3ae4bfc?w=600&h=400&fit=crop&auto=format',
];

const MIXED_IMAGES = [
  'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1762032313203-b51ec8f65964?w=600&h=400&fit=crop&auto=format',
];

// Fallback images by category for error handling
export const FALLBACK_IMAGES: Record<string, string> = {
  roses: ROSE_IMAGES[0],
  lilies: LILY_IMAGES[0],
  tulips: TULIP_IMAGES[0],
  orchids: ORCHID_IMAGES[0],
  mixed: MIXED_IMAGES[0],
};

export const DEFAULT_FALLBACK =
  'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&h=400&fit=crop&auto=format';

export const products: Product[] = [
  {
    id: 1,
    name: 'Romantic Red Roses',
    price: 49.99,
    image: ROSE_IMAGES[0],
    category: 'roses',
    rating: 4.9,
    reviews: 128,
    description: 'A dozen premium long-stem red roses arranged with eucalyptus and baby\'s breath. Perfect for anniversaries and romantic gestures.',
    inStock: true,
  },
  {
    id: 2,
    name: 'Pink Blush Bouquet',
    price: 39.99,
    image: ROSE_IMAGES[1],
    category: 'roses',
    rating: 4.8,
    reviews: 96,
    description: 'Soft pink roses complemented by lavender and cream blooms. A delicate arrangement perfect for any occasion.',
    inStock: true,
  },
  {
    id: 3,
    name: 'White Rose Elegance',
    price: 44.99,
    image: ROSE_IMAGES[2],
    category: 'roses',
    rating: 4.7,
    reviews: 84,
    description: 'Pure white roses arranged with silver eucalyptus for a sophisticated, elegant look. Ideal for weddings and formal events.',
    inStock: true,
  },
  {
    id: 4,
    name: 'Stargazer Lily Arrangement',
    price: 54.99,
    image: LILY_IMAGES[0],
    category: 'lilies',
    rating: 4.9,
    reviews: 112,
    description: 'Dramatic stargazer lilies with their signature pink and white coloring. A show-stopping centerpiece for any room.',
    inStock: true,
  },
  {
    id: 5,
    name: 'Peaceful White Lilies',
    price: 42.99,
    image: LILY_IMAGES[1],
    category: 'lilies',
    rating: 4.6,
    reviews: 67,
    description: 'Elegant white lilies symbolizing purity and peace. Perfect for sympathy arrangements or peaceful home decor.',
    inStock: true,
  },
  {
    id: 6,
    name: 'Orange Lily Sunshine',
    price: 38.99,
    image: LILY_IMAGES[2],
    category: 'lilies',
    rating: 4.5,
    reviews: 53,
    description: 'Vibrant orange lilies that bring warmth and energy to any space. Ideal for celebrations and cheerful occasions.',
    inStock: true,
  },
  {
    id: 7,
    name: 'Dutch Tulip Garden',
    price: 36.99,
    image: TULIP_IMAGES[0],
    category: 'tulips',
    rating: 4.7,
    reviews: 89,
    description: 'A colorful mix of Dutch tulips in seasonal colors. Fresh from the fields, bringing spring to your doorstep.',
    inStock: true,
  },
  {
    id: 8,
    name: 'Purple Tulip Dreams',
    price: 34.99,
    image: TULIP_IMAGES[1],
    category: 'tulips',
    rating: 4.8,
    reviews: 71,
    description: 'Deep purple tulips arranged with delicate greenery. A sophisticated choice for the discerning flower lover.',
    inStock: true,
  },
  {
    id: 9,
    name: 'Elegant White Orchid',
    price: 59.99,
    image: ORCHID_IMAGES[0],
    category: 'orchids',
    rating: 4.9,
    reviews: 145,
    description: 'A stunning phalaenopsis orchid in a ceramic pot. Long-lasting and elegant, perfect for gifting or home decor.',
    inStock: true,
  },
  {
    id: 10,
    name: 'Pink Orchid Delight',
    price: 55.99,
    image: ORCHID_IMAGES[1],
    category: 'orchids',
    rating: 4.8,
    reviews: 98,
    description: 'Beautiful pink orchid with cascading blooms. A gift that keeps giving with proper care.',
    inStock: true,
  },
  {
    id: 11,
    name: 'Garden Celebration',
    price: 64.99,
    image: MIXED_IMAGES[0],
    category: 'mixed',
    rating: 4.9,
    reviews: 156,
    description: 'A lush mixed bouquet featuring roses, lilies, and seasonal accents. Our bestselling arrangement for special occasions.',
    inStock: true,
  },
  {
    id: 12,
    name: 'Sunset Bouquet',
    price: 52.99,
    image: MIXED_IMAGES[1],
    category: 'mixed',
    rating: 4.7,
    reviews: 82,
    description: 'Warm sunset tones with mixed flowers including sunflowers, roses, and daisies. Bring the sunshine indoors.',
    inStock: true,
  },
];
