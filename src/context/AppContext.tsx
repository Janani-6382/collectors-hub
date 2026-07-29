import { createContext, useContext, useEffect, useMemo, useState, useCallback, type ReactNode } from 'react';
import type { CollectionBucket, CollectionItem, Product } from '../types';

interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'error';
}

interface AppContextValue {
  collectionItems: CollectionItem[];
  addToCollection: (product: Product, bucket: CollectionBucket) => void;
  removeFromCollection: (entryId: string) => void;
  moveItem: (entryId: string, bucket: CollectionBucket) => void;
  isInBucket: (productId: string, bucket: CollectionBucket) => boolean;

  likedPostIds: Set<string>;
  toggleLike: (postId: string) => void;
  savedPostIds: Set<string>;
  toggleSave: (postId: string) => void;

  theme: 'light' | 'dark';
  toggleTheme: () => void;

  toasts: Toast[];
  pushToast: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEYS = {
  collection: 'collectors-hub:collection',
  likes: 'collectors-hub:likes',
  saves: 'collectors-hub:saves',
  theme: 'collectors-hub:theme',
};

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [collectionItems, setCollectionItems] = useState<CollectionItem[]>(() =>
    readJSON(STORAGE_KEYS.collection, [])
  );
  const [likedPostIds, setLikedPostIds] = useState<Set<string>>(
    () => new Set(readJSON<string[]>(STORAGE_KEYS.likes, []))
  );
  const [savedPostIds, setSavedPostIds] = useState<Set<string>>(
    () => new Set(readJSON<string[]>(STORAGE_KEYS.saves, []))
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    readJSON(STORAGE_KEYS.theme, 'dark')
  );
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.collection, JSON.stringify(collectionItems));
  }, [collectionItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.likes, JSON.stringify(Array.from(likedPostIds)));
  }, [likedPostIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.saves, JSON.stringify(Array.from(savedPostIds)));
  }, [savedPostIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const pushToast = useCallback((message: string, tone: Toast['tone'] = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const isInBucket = useCallback(
    (productId: string, bucket: CollectionBucket) =>
      collectionItems.some((item) => item.productId === productId && item.bucket === bucket),
    [collectionItems]
  );

  const addToCollection = useCallback(
    (product: Product, bucket: CollectionBucket) => {
      const alreadyThere = collectionItems.some(
        (item) => item.productId === product.id && item.bucket === bucket
      );
      if (alreadyThere) {
        pushToast(`${product.title} is already in ${bucket}.`, 'info');
        return;
      }
      const entry: CollectionItem = {
        id: `${product.id}-${bucket}-${Date.now()}`,
        productId: product.id,
        title: product.title,
        image: product.image,
        category: product.category,
        dateAdded: new Date().toISOString(),
        estimatedValue: product.price,
        bucket,
      };
      setCollectionItems((prev) => [entry, ...prev]);
      pushToast(`Added "${product.title}" to ${bucket}.`, 'success');
    },
    [collectionItems, pushToast]
  );

  const removeFromCollection = useCallback(
    (entryId: string) => {
      setCollectionItems((prev) => {
        const entry = prev.find((e) => e.id === entryId);
        if (entry) pushToast(`Removed "${entry.title}" from ${entry.bucket}.`, 'info');
        return prev.filter((e) => e.id !== entryId);
      });
    },
    [pushToast]
  );

  const moveItem = useCallback(
    (entryId: string, bucket: CollectionBucket) => {
      setCollectionItems((prev) => {
        const entry = prev.find((e) => e.id === entryId);
        if (!entry) return prev;
        const duplicate = prev.some(
          (e) => e.productId === entry.productId && e.bucket === bucket && e.id !== entryId
        );
        if (duplicate) {
          pushToast(`"${entry.title}" already exists in ${bucket}.`, 'info');
          return prev;
        }
        pushToast(`Moved "${entry.title}" to ${bucket}.`, 'success');
        return prev.map((e) => (e.id === entryId ? { ...e, bucket } : e));
      });
    },
    [pushToast]
  );

  const toggleLike = useCallback((postId: string) => {
    setLikedPostIds((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  }, []);

  const toggleSave = useCallback((postId: string) => {
    setSavedPostIds((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      collectionItems,
      addToCollection,
      removeFromCollection,
      moveItem,
      isInBucket,
      likedPostIds,
      toggleLike,
      savedPostIds,
      toggleSave,
      theme,
      toggleTheme,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      collectionItems,
      addToCollection,
      removeFromCollection,
      moveItem,
      isInBucket,
      likedPostIds,
      toggleLike,
      savedPostIds,
      toggleSave,
      theme,
      toggleTheme,
      toasts,
      pushToast,
      dismissToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
