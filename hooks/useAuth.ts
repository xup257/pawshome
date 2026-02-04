import { useAuthContext } from '../context/AuthContext';
import { signIn, signUp, signOut } from '../lib/auth';

export function useAuth() {
    const { user, profile, loading, refreshProfile } = useAuthContext();

    const login = async (email: string, password: string) => {
        await signIn(email, password);
    };

    const register = async (email: string, password: string, username?: string) => {
        await signUp(email, password, username);
    };

    const logout = async () => {
        await signOut();
    };

    return {
        user,
        profile,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshProfile,
    };
}
