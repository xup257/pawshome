import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HomeScreen } from './screens/HomeScreen';
import { PetDetailScreen } from './screens/PetDetailScreen';
import { ApplicationScreen } from './screens/ApplicationScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { BottomNav } from './components/BottomNav';
import { LoginModal } from './components/LoginModal';
import { useAuth } from './hooks/useAuth';
import { usePets } from './hooks/usePets';
import { useFavorites } from './hooks/useFavorites';
import { Screen, Pet } from './types';

// 主应用内容组件
const AppContent: React.FC = () => {
    const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
    const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
    const [showLoginModal, setShowLoginModal] = useState(false);

    // 认证相关
    const { user, isAuthenticated, login, register, logout, loading: authLoading } = useAuth();

    // 宠物数据
    const { pets, loading: petsLoading, search, refresh: refreshPets } = usePets();

    // 收藏功能
    const { favorites, toggleFavorite, isFavorite, count: favoriteCount } = useFavorites();

    // 页面切换时滚动到顶部
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentScreen]);

    const navigateTo = (screen: Screen) => {
        setCurrentScreen(screen);
    };

    const handlePetClick = (pet: Pet) => {
        setSelectedPet(pet);
        navigateTo('detail');
    };

    const handleStart = () => {
        navigateTo('home');
    };

    const handleLoginClick = () => {
        setShowLoginModal(true);
    };

    const handleToggleFavorite = async (petId: string) => {
        if (!isAuthenticated) {
            setShowLoginModal(true);
            return;
        }
        await toggleFavorite(petId);
    };

    const handleLogout = async () => {
        await logout();
        navigateTo('home');
    };

    return (
        <div className="relative mx-auto max-w-md w-full min-h-screen bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden">
            {currentScreen === 'welcome' && (
                <WelcomeScreen
                    onStart={handleStart}
                    onLoginClick={handleLoginClick}
                />
            )}

            {currentScreen === 'home' && (
                <>
                    <HomeScreen
                        pets={pets}
                        loading={petsLoading}
                        onPetClick={handlePetClick}
                        onSearch={search}
                        onFavoriteClick={handleToggleFavorite}
                        isFavorite={isFavorite}
                    />
                    <BottomNav activeScreen="home" onNavigate={navigateTo} />
                </>
            )}

            {currentScreen === 'detail' && selectedPet && (
                <PetDetailScreen
                    pet={selectedPet}
                    isFavorite={isFavorite(selectedPet.id)}
                    onToggleFavorite={() => handleToggleFavorite(selectedPet.id)}
                    onBack={() => navigateTo('home')}
                    onAdopt={() => {
                        if (!isAuthenticated) {
                            setShowLoginModal(true);
                            return;
                        }
                        navigateTo('application');
                    }}
                />
            )}

            {currentScreen === 'application' && selectedPet && (
                <ApplicationScreen
                    pet={selectedPet}
                    onBack={() => navigateTo('detail')}
                    onSuccess={() => {
                        alert("申请已提交！我们会尽快联系您。");
                        navigateTo('home');
                    }}
                />
            )}

            {currentScreen === 'profile' && (
                <>
                    <ProfileScreen
                        favoriteCount={favoriteCount}
                        isAuthenticated={isAuthenticated}
                        onLoginClick={handleLoginClick}
                        onLogout={handleLogout}
                    />
                    <BottomNav activeScreen="profile" onNavigate={navigateTo} />
                </>
            )}

            {/* 登录弹窗 */}
            <LoginModal
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
                onLogin={login}
                onRegister={register}
            />
        </div>
    );
};

// 根组件（包含 Provider）
const App: React.FC = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
};

export default App;
