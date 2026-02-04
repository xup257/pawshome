import { useState, useEffect, useCallback } from 'react';
import { getPets, searchPets } from '../lib/api';
import { PETS } from '../constants';
import type { Pet } from '../types';

interface UsePetsOptions {
    fallbackToLocal?: boolean; // 后端失败时是否使用本地数据
}

export function usePets(options: UsePetsOptions = { fallbackToLocal: true }) {
    const [pets, setPets] = useState<Pet[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    // 获取宠物列表
    const fetchPets = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getPets();
            setPets(data.length > 0 ? data : (options.fallbackToLocal ? PETS : []));
        } catch (err) {
            console.error('获取宠物列表失败:', err);
            setError(err as Error);
            // 后端失败时使用本地数据作为备用
            if (options.fallbackToLocal) {
                setPets(PETS);
            }
        } finally {
            setLoading(false);
        }
    }, [options.fallbackToLocal]);

    // 搜索宠物
    const search = useCallback(async (query: string, filters?: {
        breed?: string;
        gender?: 'male' | 'female';
        category?: string;
    }) => {
        setLoading(true);
        setError(null);
        try {
            const data = await searchPets(query, filters);
            setPets(data);
        } catch (err) {
            console.error('搜索宠物失败:', err);
            setError(err as Error);
            // 本地搜索备用
            if (options.fallbackToLocal) {
                const filtered = PETS.filter(pet =>
                    pet.name.includes(query) || pet.breed.includes(query)
                );
                setPets(filtered);
            }
        } finally {
            setLoading(false);
        }
    }, [options.fallbackToLocal]);

    // 刷新列表
    const refresh = useCallback(() => {
        fetchPets();
    }, [fetchPets]);

    useEffect(() => {
        fetchPets();
    }, [fetchPets]);

    return {
        pets,
        loading,
        error,
        search,
        refresh,
    };
}
