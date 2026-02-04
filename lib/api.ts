import { supabase, DbPet, DbApplication } from './supabase';
import type { Pet } from '../types';

// 将数据库宠物数据转换为前端格式
function transformPet(dbPet: DbPet): Pet {
    return {
        id: dbPet.id,
        name: dbPet.name,
        breed: dbPet.breed,
        gender: dbPet.gender,
        age: dbPet.age,
        distance: dbPet.location || '未知',
        price: dbPet.price || undefined,
        weight: dbPet.weight || undefined,
        image: dbPet.image,
        tags: dbPet.tags || undefined,
        location: dbPet.location || undefined,
        description: dbPet.description || undefined,
        owner: dbPet.shelter_name ? {
            name: '志愿者',
            shelter: dbPet.shelter_name,
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUwfBAvQ7-iwuqCZ4JbXDxlmEc4HlZ9Vkal01tEupop6JW8UHCR47DPBnCL8zgVeBpQw_PyKdk-IziIXXm8781-ZL6jHwts5ZYojWBwGk_z5xTbG6L_CfYOWVh5mnXzStX_xbsWrpnu3w7vqUcnzvLLMt9jCt5ba1ExjZkJ-BpiQjUE87bJ3oh3vcYDm1gVkDm1zQQ4-u1fnM8ipESdDUVY5jXUHYKCX0aD_G0QHZKQ3z0uaM1YmvSWMx1js5AlxazqebIbRmPTII',
        } : undefined,
        gallery: dbPet.gallery || undefined,
    };
}

// ============ 宠物相关 API ============

// 获取所有宠物
export async function getPets(): Promise<Pet[]> {
    const { data, error } = await supabase
        .from('pets')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []).map(transformPet);
}

// 根据 ID 获取宠物详情
export async function getPetById(id: string): Promise<Pet | null> {
    const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null;
        throw error;
    }
    return transformPet(data);
}

// 搜索宠物
export async function searchPets(query: string, filters?: {
    breed?: string;
    gender?: 'male' | 'female';
    category?: string;
}): Promise<Pet[]> {
    let queryBuilder = supabase.from('pets').select('*');

    // 搜索名称或品种
    if (query) {
        queryBuilder = queryBuilder.or(`name.ilike.%${query}%,breed.ilike.%${query}%`);
    }

    // 筛选条件
    if (filters?.breed) {
        queryBuilder = queryBuilder.ilike('breed', `%${filters.breed}%`);
    }
    if (filters?.gender) {
        queryBuilder = queryBuilder.eq('gender', filters.gender);
    }

    const { data, error } = await queryBuilder.order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []).map(transformPet);
}

// ============ 收藏相关 API ============

// 获取用户收藏列表
export async function getFavorites(userId: string): Promise<string[]> {
    const { data, error } = await supabase
        .from('favorites')
        .select('pet_id')
        .eq('user_id', userId);

    if (error) throw error;
    return (data || []).map(f => f.pet_id);
}

// 添加收藏
export async function addFavorite(userId: string, petId: string): Promise<void> {
    const { error } = await supabase
        .from('favorites')
        .insert({ user_id: userId, pet_id: petId });

    if (error && error.code !== '23505') throw error; // 忽略重复插入错误
}

// 移除收藏
export async function removeFavorite(userId: string, petId: string): Promise<void> {
    const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('pet_id', petId);

    if (error) throw error;
}

// 获取收藏数量
export async function getFavoriteCount(userId: string): Promise<number> {
    const { count, error } = await supabase
        .from('favorites')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId);

    if (error) throw error;
    return count || 0;
}

// ============ 领养申请相关 API ============

// 提交领养申请
export async function submitApplication(data: {
    userId: string;
    petId: string;
    housingType: string;
    hasExperience: boolean;
    motivation: string;
}): Promise<DbApplication> {
    const { data: application, error } = await supabase
        .from('applications')
        .insert({
            user_id: data.userId,
            pet_id: data.petId,
            housing_type: data.housingType,
            has_experience: data.hasExperience,
            motivation: data.motivation,
        })
        .select()
        .single();

    if (error) throw error;
    return application;
}

// 获取用户申请列表
export async function getApplications(userId: string): Promise<(DbApplication & { pet: Pet })[]> {
    const { data, error } = await supabase
        .from('applications')
        .select(`
      *,
      pets (*)
    `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(app => ({
        ...app,
        pet: transformPet(app.pets as DbPet),
    }));
}

// 获取进行中的申请数量
export async function getPendingApplicationCount(userId: string): Promise<number> {
    const { count, error } = await supabase
        .from('applications')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('status', 'pending');

    if (error) throw error;
    return count || 0;
}
