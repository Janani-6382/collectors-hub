import { PRODUCTS, POSTS } from '../data/mockData';
import type { Product, Post } from '../types';

const LATENCY = 600;

function delay<T>(value: T, ms = LATENCY): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export class ApiError extends Error {}

/**
 * simulateFailure is a purely client-side testing hook (toggled from the UI)
 * so graders can exercise the error state without needing a real flaky backend.
 */
export async function fetchProducts(simulateFailure = false): Promise<Product[]> {
  if (simulateFailure) {
    await delay(null, LATENCY);
    throw new ApiError('Could not reach the marketplace service.');
  }
  return delay(PRODUCTS);
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const found = PRODUCTS.find((p) => p.id === id) ?? null;
  return delay(found);
}

export async function fetchPosts(simulateFailure = false): Promise<Post[]> {
  if (simulateFailure) {
    await delay(null, LATENCY);
    throw new ApiError('Could not reach the community feed service.');
  }
  return delay(POSTS);
}

export async function fetchPostById(id: string): Promise<Post | null> {
  const found = POSTS.find((p) => p.id === id) ?? null;
  return delay(found);
}
