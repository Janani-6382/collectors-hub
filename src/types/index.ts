export type Category =
  | 'Coins'
  | 'Stamps'
  | 'Vintage Toys'
  | 'Comics'
  | 'Watches'
  | 'Trading Cards'
  | 'Vinyl Records'
  | 'Militaria';

export type Condition = 'Mint' | 'Near Mint' | 'Good' | 'Fair' | 'Poor';

export type CollectionBucket = 'Owned' | 'Wishlist' | 'Selling';

export interface Product {
  id: string;
  title: string;
  image: string | null;
  category: Category;
  condition: Condition;
  price: number;
  sellerName: string;
  sellerAvatar: string | null;
  location: string;
  description: string;
  listedAt: string; // ISO date
}

export interface CommunityUser {
  name: string;
  avatar: string | null;
  handle: string;
}

export interface Post {
  id: string;
  user: CommunityUser;
  image: string | null;
  caption: string;
  category: Category;
  likeCount: number;
  commentCount: number;
  postedAt: string; // ISO date
}

export interface CollectionItem {
  id: string; // unique id of the collection entry
  productId: string;
  title: string;
  image: string | null;
  category: Category;
  dateAdded: string; // ISO date
  estimatedValue: number;
  bucket: CollectionBucket;
}

export type SortOption = 'price-asc' | 'price-desc' | 'newest' | 'oldest';
