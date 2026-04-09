"use client";

import { useState, useCallback } from "react";
import { postLike, deleteLike } from "@/lib/api/client/likes";

interface UseFavoriteResult {
  isFav: boolean;
  isLoading: boolean;
  error: string | null;
  toggleFavorite: () => Promise<void>;
}

export function useFavorite(contentId: number, initialFavorite: boolean): UseFavoriteResult {
  const [isFav, setIsFav] = useState(initialFavorite);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleFavorite = useCallback(async () => {
    if (isLoading) return;

    const previousFav = isFav;
    const willFavorite = !isFav;

    setError(null);
    setIsFav(willFavorite);
    setIsLoading(true);

    try {
      if (willFavorite) {
        await postLike(contentId);
      } else {
        await deleteLike(contentId);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);

      if (willFavorite && message.includes("409")) {
        // 既に登録済み: お気に入り状態を維持、エラー非表示
      } else if (!willFavorite && message.includes("404")) {
        // お気に入り/コンテンツ不在: 未登録状態を維持、エラー非表示
      } else {
        // その他のエラー: ロールバック + エラー表示
        setIsFav(previousFav);
        setError(message);
      }
    } finally {
      setIsLoading(false);
    }
  }, [contentId, isFav, isLoading]);

  return { isFav, isLoading, error, toggleFavorite };
}
