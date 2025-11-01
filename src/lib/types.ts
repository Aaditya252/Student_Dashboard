import { type ImagePlaceholder } from './placeholder-images';

export type Meal = {
  name: string;
  calories: number;
  nutrition: string;
  image?: ImagePlaceholder;
};

export type Transaction = {
  id: string;
  type: 'recharge' | 'debit';
  amount: number;
  description: string;
};
