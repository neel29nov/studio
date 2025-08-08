import type { Deal } from './types';

let deals: Deal[] = [
  {
    id: '1',
    title: 'Wireless Bluetooth Headphones',
    description: 'High-fidelity wireless headphones with noise-cancellation and a 20-hour battery life. Perfect for music lovers and frequent travelers.',
    price: 79.99,
    originalPrice: 129.99,
    discountPercentage: 38,
    category: 'Electronics',
    tags: ['audio', 'wireless', 'headphones'],
    imageUrl: 'https://placehold.co/600x400.png',
    source: 'Amazon',
    url: '#',
  },
  {
    id: '2',
    title: 'Smart Fitness Tracker Watch',
    description: 'Monitor your daily activity, heart rate, and sleep patterns with this sleek and waterproof smart fitness tracker.',
    price: 49.50,
    originalPrice: 89.99,
    discountPercentage: 45,
    category: 'Wearables',
    tags: ['fitness', 'health', 'smartwatch'],
    imageUrl: 'https://placehold.co/600x400.png',
    source: 'Flipkart',
    url: '#',
  },
  {
    id: '3',
    title: 'Professional Gaming Mouse',
    description: 'Ergonomic gaming mouse with customizable RGB lighting, 16000 DPI sensor, and programmable buttons for the ultimate gaming experience.',
    price: 35.00,
    originalPrice: 59.99,
    discountPercentage: 42,
    category: 'Gaming Accessories',
    tags: ['gaming', 'pc', 'mouse'],
    imageUrl: 'https://placehold.co/600x400.png',
    source: 'Amazon',
    url: '#',
  },
  {
    id: '4',
    title: '4K Ultra HD Smart TV 55-inch',
    description: 'Immerse yourself in stunning 4K clarity and vibrant colors. This smart TV comes with all your favorite streaming apps built-in.',
    price: 399.99,
    originalPrice: 549.99,
    discountPercentage: 27,
    category: 'Electronics',
    tags: ['tv', 'home entertainment', '4k'],
    imageUrl: 'https://placehold.co/600x400.png',
    source: 'Flipkart',
    url: '#',
  },
  {
    id: '5',
    title: 'Robotic Vacuum Cleaner',
    description: 'Smart robotic vacuum with Wi-Fi connectivity, self-charging, and powerful suction for pet hair. Works with Alexa.',
    price: 179.99,
    originalPrice: 299.99,
    discountPercentage: 40,
    category: 'Home Appliances',
    tags: ['smart home', 'cleaning', 'robot'],
    imageUrl: 'https://placehold.co/600x400.png',
    source: 'Amazon',
    url: '#',
  },
  {
    id: '6',
    title: 'Espresso Coffee Machine',
    description: 'Barista-grade espresso machine with a built-in milk frother. Enjoy lattes, cappuccinos, and more from the comfort of your home.',
    price: 119.00,
    originalPrice: 199.00,
    discountPercentage: 40,
    category: 'Kitchen Appliances',
    tags: ['coffee', 'kitchen', 'espresso'],
    imageUrl: 'https://placehold.co/600x400.png',
    source: 'Flipkart',
    url: '#',
  },
];

export function getDeals(): Deal[] {
  return deals;
}

export function addDeal(deal: Deal) {
  deals = [deal, ...deals];
}
