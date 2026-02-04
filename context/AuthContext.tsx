import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { getCurrentUser, onAuthStateChange, getProfile } from '../lib/auth';
import type { DbProfile } from '../lib/supabase';

interface AuthContextType {
    user: User | null;
    profile: DbProfile | null;
    loading: boolean;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<DbProfile | null>(null);
    const [loading, setLoading] = useState(true);

    // 获取用户资料
    const fetchProfile = async (userId: string) => {
        try {
            const profileData = await getProfile(userId);
            setProfile(profileData);
        } catch (error) {
            console.error('获取用户资料失败:', error);
        }
    };

    // 刷新用户资料
    const refreshProfile = async () => {
        if (user) {
            await fetchProfile(user.id);
        }
    };

    useEffect(() => {
        // 初始化时获取当前用户
        const initAuth = async () => {
            try {
                const currentUser = await getCurrentUser();
                setUser(currentUser);
                if (currentUser) {
                    await fetchProfile(currentUser.id);
                }
            } catch (error) {
                console.error('初始化认证失败:', error);
            } finally {
                setLoading(false);
            }
        };

        initAuth();

        // 监听认证状态变化
        const { data: { subscription } } = onAuthStateChange((newUser) => {
            setUser(newUser);
            if (newUser) {
                fetchProfile(newUser.id);
            } else {
                setProfile(null);
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    return (
        <AuthContext.Provider value={{ user, profile, loading, refreshProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext 必须在 AuthProvider 内部使用');
    }
    return context;
};
