import React from 'react';
import { Icon } from '../components/Icon';
import { IMAGES } from '../constants';

interface WelcomeScreenProps {
    onStart: () => void;
    onLoginClick?: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, onLoginClick }) => {
    return (
        <div className="relative flex flex-col h-full min-h-screen w-full bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden">
            {/* Hero Section */}
            <div className="flex-1 w-full relative group/image">
                <div className="w-full h-full relative overflow-hidden rounded-b-[3rem] shadow-sm z-10">
                    <div
                        className="absolute inset-0 bg-center bg-cover bg-no-repeat transform transition-transform duration-1000 group-hover/image:scale-105"
                        style={{ backgroundImage: `url('${IMAGES.welcomeHero}')` }}
                        role="img"
                        aria-label="Human hand holding dog paw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none"></div>
                </div>
                {/* Decorative blobs */}
                <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-primary/20 rounded-full blur-2xl z-0 pointer-events-none"></div>
                <div className="absolute top-12 -left-12 w-24 h-24 bg-primary/10 rounded-full blur-xl z-0 pointer-events-none"></div>
            </div>

            {/* Content */}
            <div className="relative z-20 flex flex-col px-6 pt-10 pb-8 bg-background-light dark:bg-background-dark">
                {/* Pagination Dots */}
                <div className="flex justify-center items-center space-x-2 mb-8">
                    <div className="h-2 w-6 bg-primary rounded-full"></div>
                    <div className="h-2 w-2 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                    <div className="h-2 w-2 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                </div>

                {/* Text */}
                <div className="text-center space-y-4 mb-10">
                    <h1 className="text-text-main dark:text-[#f0f0f0] text-3xl tracking-tight font-extrabold leading-tight">
                        给流浪的它一个家
                    </h1>
                    <p className="text-text-sub dark:text-gray-400 text-base font-medium leading-relaxed max-w-[280px] mx-auto">
                        在这里，遇见你未来的毛孩子，<br />开启一段温暖的陪伴之旅
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3 w-full">
                    <button
                        onClick={onStart}
                        className="relative w-full h-14 bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all duration-200 rounded-full flex items-center justify-center group shadow-[0_4px_14px_rgba(250,198,56,0.4)]"
                    >
                        <span className="text-[#181611] text-lg font-bold tracking-wide mr-2">立即开启</span>
                        <Icon name="arrow_forward" className="text-[#181611] text-[20px] transition-transform group-hover:translate-x-1" />
                    </button>

                    <button
                        onClick={onLoginClick}
                        className="w-full h-12 bg-transparent hover:bg-black/5 dark:hover:bg-white/10 active:scale-[0.98] transition-all duration-200 rounded-full flex items-center justify-center"
                    >
                        <span className="text-text-sub dark:text-gray-400 text-sm font-bold tracking-wide">登录 / 注册</span>
                    </button>
                </div>

                {/* Safety space */}
                <div className="h-2"></div>
            </div>
        </div>
    );
};
