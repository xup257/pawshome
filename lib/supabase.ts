import { createClient } from '@supabase/supabase-js';

// Supabase 配置
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('缺少 Supabase 环境变量配置');
}

// 创建 Supabase 客户端
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 数据库类型定义
export interface DbPet {
  id: string;
  name: string;
  breed: string;
  gender: 'male' | 'female';
  age: string;
  price: string | null;
  weight: string | null;
  image: string;
  location: string | null;
  description: string | null;
  tags: string[] | null;
  gallery: string[] | null;
  owner_id: string | null;
  shelter_name: string | null;
  created_at: string;
}

export interface DbProfile {
  id: string;
  username: string | null;
  avatar_url: string | null;
  location: string | null;
  created_at: string;
}

export interface DbFavorite {
  id: string;
  user_id: string;
  pet_id: string;
  created_at: string;
}

export interface DbApplication {
  id: string;
  user_id: string;
  pet_id: string;
  housing_type: string | null;
  has_experience: boolean | null;
  motivation: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}
