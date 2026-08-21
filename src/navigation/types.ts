import { Product } from '../types/product';

export type HomeStackParamList = {
  HomeMain: undefined;
  ProductDetails: { product: Product };
};

export type RootTabParamList = {
  HomeTab: undefined;
  CartTab: undefined;
  ProfileTab: undefined;
};
