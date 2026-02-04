import { useState, useEffect, useCallback } from 'react';
import { getFavorites, addFavorite, removeFavorite } from '../lib/api';
import { useAuth } from './useAuth';

export function useFavorites() {
    const { user, isAuthenticated } = useAuth();
    const [favorites, setFavorites] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    // 获取收藏列表
    const fetchFavorites = useCallback(async () => {
        if (!user) {
            setFavorites([]);
            return;
        }

        setLoading(true);
        try {
            const data = await getFavorites(user.id);
            setFavorites(data);
        } catch (error) {
            console.error('获取收藏列表失败:', error);
        } finally {
            setLoading(false);
        }
    }, [user]);

    // 切换收藏状态
    const toggleFavorite = useCallback(async (petId: string) => {
        if (!user) {
            // 未登录时返回 false，提示需要登录
            return false;
        }

        const isFavorite = favorites.includes(petId);

        // 乐观更新
        setFavorites(prev =>
            isFavorite
                ? prev.filter(id => id !== petId)
                : [...prev, petId]
        );

        try {
            if (isFavorite) {
                await removeFavorite(user.id, petId);
            } else {
                await addFavorite(user.id, petId);
            }
            return true;
        } catch (error) {
            console.error('更新收藏失败:', error);
            // 回滚
            setFavorites(prev =>
                isFavorite
                    ? [...prev, petId]
                    : prev.filter(id => id !== petId)
            );
            return false;
        }
    }, [user, favorites]);

    // 检查是否已收藏
    const isFavorite = useCallback((petId: string) => {
        return favorites.includes(petId);
    }, [favorites]);

    useEffect(() => {
        if (isAuthenticated) {
            fetchFavorites();
        } else {
            setFavorites([]);
        }
    }, [isAuthenticated, fetchFavorites]);

    return {
        favorites,
        loading,
        toggleFavorite,
        isFavorite,
        refresh: fetchFavorites,
        count: favorites.length,
    };
}
