import { type ImagePlaceholder } from './placeholder-images';

export type Meal = {
  name: string;
  image?: ImagePlaceholder;
  calories: number;
  nutrition: string;
};

export type Transaction = {
  id: string;
  type: 'recharge' | 'debit';
  amount: number;
  description: string;
};
