export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'drink' | 'snack' | 'dessert';
}

export interface Review {
  id: number;
  user: string;
  text: string;
  rating: number;
}