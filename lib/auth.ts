import { supabase } from './supabase';
import type { User } from '@supabase/supabase-js';

// 用户注册
export async function signUp(email: string, password: string, username?: string) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                username: username || email.split('@')[0],
            },
        },
    });

    if (error) throw error;

    // 创建用户资料
    if (data.user) {
        await supabase.from('profiles').upsert({
            id: data.user.id,
            username: username || email.split('@')[0],
            avatar_url: null,
            location: null,
        });
    }

    return data;
}

// 用户登录
export async function signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) throw error;
    return data;
}

// 用户登出
export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
}

// 获取当前用户
export async function getCurrentUser(): Promise<User | null> {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
}

// 监听认证状态变化
export function onAuthStateChange(callback: (user: User | null) => void) {
    return supabase.auth.onAuthStateChange((event, session) => {
        callback(session?.user ?? null);
    });
}

// 获取用户资料
export async function getProfile(userId: string) {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
}

// 更新用户资料
export async function updateProfile(userId: string, updates: {
    username?: string;
    avatar_url?: string;
    location?: string;
}) {
    const { data, error } = await supabase
        .from('profiles')
        .upsert({
            id: userId,
            ...updates,
        })
        .select()
        .single();

    if (error) throw error;
    return data;
}
