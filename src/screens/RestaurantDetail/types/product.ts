export interface IProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  hasComplement: boolean;
  isAvailable: boolean;
  images: string[];
}
