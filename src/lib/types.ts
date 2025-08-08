export type Deal = {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  category: string;
  tags: string[];
  imageUrl: string;
  source: 'Amazon' | 'Flipkart';
  url: string;
};
