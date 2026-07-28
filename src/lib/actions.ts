"use server";

import { searchProducts, getFeaturedProducts, getTopCategories, getProductsByCategorySlug, getProductsBySlugs } from './api';

export const searchProductsAction = async (search: string) => {
  return await searchProducts(search);
};

export const getFeaturedProductsAction = async () => {
  return await getFeaturedProducts();
};

export const getTopCategoriesAction = async () => {
  return await getTopCategories();
};

export const getProductsByCategorySlugAction = async (slug: string) => {
  return await getProductsByCategorySlug(slug);
};

export const getProductsBySlugsAction = async (slugs: string[]) => {
  return await getProductsBySlugs(slugs);
};
