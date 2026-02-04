import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { Pet } from '../types';

interface HomeScreenProps {
    pets: Pet[];
    loading?: boolean;
    onPetClick: (pet: Pet) => void;
    onSearch?: (query: string, filters?: { category?: string }) => void;
    onFavoriteClick?: (petId: string) => void;
    isFavorite?: (petId: string) => boolean;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
    pets,
    loading = false,
    onPetClick,
    onSearch,
    onFavoriteClick,
    isFavorite,
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<string>('全部');

    const categories = [
        { icon: '', label: '全部' },
        { icon: '🐶', label: '狗狗' },
        { icon: '🐱', label: '猫猫' },
        { icon: '🐰', label: '兔子' },
        { icon: '🦜', label: '鸟儿' },
    ];

    const handleSearch = () => {
        if (onSearch) {
            onSearch(searchQuery, { category: activeCategory === '全部' ? undefined : activeCategory });
        }
    };

    const handleCategoryClick = (category: string) => {
        setActiveCategory(category);
        if (onSearch) {
            onSearch(searchQuery, { category: category === '全部' ? undefined : category });
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="relative flex flex-col h-full min-h-screen w-full bg-background-light dark:bg-background-dark pb-28">
            {/* Header */}
            <header className="flex items-center justify-between px-6 pt-6 pb-2">
                <div className="flex flex-col">
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">位置</p>
                    <div className="flex items-center gap-1 text-primary cursor-pointer">
                        <Icon name="location_on" className="text-[20px]" />
                        <span className="text-gray-900 dark:text-white font-bold text-lg">纽约</span>
                        <Icon name="expand_more" className="text-[20px]" />
                    </div>
                </div>
                <button className="size-12 rounded-full bg-white dark:bg-card-dark shadow-soft flex items-center justify-center hover:scale-105 transition-transform active:scale-95 group">
                    <Icon name="notifications" className="text-primary text-[24px] group-hover:text-orange-600 transition-colors" />
                </button>
            </header>

            {/* Hero Title */}
            <section className="px-6 py-4">
                <h1 className="text-3xl font-black text-gray-900 dark:text-white leading-tight">
                    发现你的 <br />
                    <span className="text-primary">新朋友</span> 👋
                </h1>
            </section>

            {/* Search */}
            <section className="px-6 mb-6">
                <div className="relative flex items-center w-full h-14 rounded-full shadow-soft bg-white dark:bg-card-dark overflow-hidden transition-all focus-within:ring-2 focus-within:ring-primary/50">
                    <div className="grid place-items-center h-full w-12 text-gray-400">
                        <Icon name="search" />
                    </div>
                    <input
                        type="text"
                        placeholder="搜索品种、年龄、性别..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="peer h-full w-full outline-none text-sm text-gray-700 dark:text-gray-200 pr-2 bg-transparent placeholder-gray-400 font-medium"
                    />
                    <button
                        onClick={handleSearch}
                        className="mr-2 p-2 bg-primary rounded-full text-white hover:bg-orange-600 transition-colors flex items-center justify-center"
                    >
                        <Icon name="tune" className="text-[20px]" />
                    </button>
                </div>
            </section>

            {/* Categories */}
            <section className="w-full mb-6">
                <div className="flex gap-3 px-6 overflow-x-auto no-scrollbar pb-2">
                    {categories.map((cat) => (
                        <button
                            key={cat.label}
                            onClick={() => handleCategoryClick(cat.label)}
                            className={`group flex items-center gap-2 px-5 h-11 rounded-full shrink-0 transition-all active:scale-95 ${activeCategory === cat.label
                                    ? 'bg-primary shadow-lg shadow-primary/25'
                                    : 'bg-white dark:bg-card-dark border border-transparent dark:border-gray-800 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800'
                                }`}
                        >
                            {cat.icon && <span className="text-xl">{cat.icon}</span>}
                            <span className={`text-sm font-bold ${activeCategory === cat.label
                                    ? 'text-white'
                                    : 'text-gray-600 dark:text-gray-300 group-hover:text-primary'
                                } transition-colors`}>{cat.label}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Pet List */}
            <section className="px-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">待领养宠物</h2>
                    <button className="text-sm font-semibold text-primary hover:text-orange-600">查看全部</button>
                </div>

                {/* 加载状态 */}
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="w-8 h-8 border-3 border-primary/20 border-t-primary rounded-full animate-spin" />
                    </div>
                ) : pets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                        <Icon name="pets" className="text-[48px] mb-2" />
                        <p>暂无宠物数据</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4">
                        {pets.map((pet) => (
                            <div
                                key={pet.id}
                                onClick={() => onPetClick(pet)}
                                className="bg-white dark:bg-card-dark p-3 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 group cursor-pointer"
                            >
                                <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-3">
                                    <div className="absolute top-2 right-2 z-10">
                                        <button
                                            className={`size-8 rounded-full backdrop-blur-md flex items-center justify-center transition-colors ${isFavorite?.(pet.id)
                                                    ? 'bg-white text-red-500'
                                                    : 'bg-white/30 text-white hover:bg-white hover:text-red-500'
                                                }`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onFavoriteClick?.(pet.id);
                                            }}
                                        >
                                            <Icon
                                                name="favorite"
                                                filled={isFavorite?.(pet.id)}
                                                className="text-[18px] fill-current"
                                            />
                                        </button>
                                    </div>
                                    <div
                                        className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                                        style={{ backgroundImage: `url('${pet.image}')` }}
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{pet.name}</h3>
                                        <div className={`
                      ${pet.gender === 'male' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'bg-pink-100 dark:bg-pink-900/30 text-pink-500 dark:text-pink-400'} 
                      p-1 rounded-full`}
                                        >
                                            <Icon name={pet.gender} className="text-[16px] block" />
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 font-medium">{pet.breed}</p>
                                    <div className="flex items-center justify-between">
                                        <div className="bg-orange-50 dark:bg-orange-900/20 text-primary px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                                            {pet.age}
                                        </div>
                                        <div className="flex items-center text-gray-400 text-xs">
                                            <Icon name="location_on" className="text-[14px] mr-0.5" />
                                            {pet.distance}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};
