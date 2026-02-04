import React from 'react';
import { Icon } from '../components/Icon';
import { Pet } from '../types';

interface PetDetailScreenProps {
    pet: Pet;
    isFavorite: boolean;
    onToggleFavorite: () => void;
    onBack: () => void;
    onAdopt: () => void;
}

export const PetDetailScreen: React.FC<PetDetailScreenProps> = ({
    pet,
    isFavorite,
    onToggleFavorite,
    onBack,
    onAdopt
}) => {
    // Use extended description or fallback
    const description = pet.description || "暂无描述信息。";
    const gallery = pet.gallery || [pet.image];
    const owner = pet.owner;

    return (
        <div className="relative mx-auto flex h-full min-h-screen w-full bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden flex-col">
            {/* Top Nav (Absolute) */}
            <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-12 pb-4">
                <button onClick={onBack} className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-md shadow-sm transition-transform active:scale-95">
                    <Icon name="arrow_back" className="text-text-main dark:text-white text-[20px]" />
                </button>
                <button className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-md shadow-sm transition-transform active:scale-95">
                    <Icon name="ios_share" className="text-text-main dark:text-white text-[20px]" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto pb-24 scrollbar-hide no-scrollbar">
                {/* Hero Image */}
                <div className="relative h-[420px] w-full">
                    <div
                        className="h-full w-full bg-cover bg-center transition-all duration-500"
                        style={{ backgroundImage: `url('${pet.image}')` }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent"></div>

                    {/* Favorite Button on Image */}
                    <div className="absolute top-28 right-4 z-10">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavorite();
                            }}
                            className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg backdrop-blur-md transition-all active:scale-90 ${isFavorite
                                    ? 'bg-white text-red-500'
                                    : 'bg-white/30 text-white hover:bg-white hover:text-red-500'
                                }`}
                        >
                            <Icon
                                name="favorite"
                                filled={isFavorite}
                                className={`text-[24px] transition-colors ${isFavorite ? 'scale-110' : ''}`}
                            />
                        </button>
                    </div>

                    {/* Carousel dots */}
                    <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
                        <div className="h-1.5 w-6 rounded-full bg-primary shadow-sm"></div>
                        <div className="h-1.5 w-1.5 rounded-full bg-white/60"></div>
                        <div className="h-1.5 w-1.5 rounded-full bg-white/60"></div>
                        <div className="h-1.5 w-1.5 rounded-full bg-white/60"></div>
                    </div>
                </div>

                {/* Content Sheet */}
                <div className="relative -mt-6 rounded-t-[2.5rem] bg-background-light dark:bg-background-dark px-6 pt-8">
                    {/* Header */}
                    <div className="mb-6 flex items-start justify-between">
                        <div>
                            <h1 className="text-3xl font-extrabold text-text-main dark:text-white leading-tight">{pet.name}</h1>
                            <div className="mt-1 flex items-center gap-1.5 text-text-sub dark:text-gray-400">
                                <Icon name="location_on" className="text-primary text-[18px]" />
                                <span className="text-sm font-medium">{pet.location || pet.distance}</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="rounded-lg bg-primary/10 px-3 py-1.5 text-primary font-bold text-lg dark:bg-primary/20">
                                {pet.price || '免费'}
                            </div>
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="mb-8 flex items-center justify-between gap-4">
                        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-white dark:bg-surface-dark p-3 shadow-sm border border-gray-100 dark:border-gray-800">
                            <span className="text-xs font-medium text-text-sub uppercase tracking-wider mb-1">性别</span>
                            <div className="flex items-center gap-1">
                                <span className="text-sm font-bold text-text-main dark:text-white">{pet.gender === 'male' ? '公' : '母'}</span>
                                <Icon name={pet.gender} className={`text-sm ${pet.gender === 'male' ? 'text-blue-500' : 'text-pink-500'}`} />
                            </div>
                        </div>
                        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-white dark:bg-surface-dark p-3 shadow-sm border border-gray-100 dark:border-gray-800">
                            <span className="text-xs font-medium text-text-sub uppercase tracking-wider mb-1">年龄</span>
                            <span className="text-sm font-bold text-text-main dark:text-white">{pet.age}</span>
                        </div>
                        <div className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-white dark:bg-surface-dark p-3 shadow-sm border border-gray-100 dark:border-gray-800">
                            <span className="text-xs font-medium text-text-sub uppercase tracking-wider mb-1">体重</span>
                            <span className="text-sm font-bold text-text-main dark:text-white">{pet.weight || 'N/A'}</span>
                        </div>
                    </div>

                    {/* Tags */}
                    {pet.tags && pet.tags.length > 0 && (
                        <div className="mb-8">
                            <h3 className="mb-3 text-lg font-bold text-text-main dark:text-white">性格与健康</h3>
                            <div className="flex flex-wrap gap-2.5">
                                {pet.tags.includes('已接种疫苗') && (
                                    <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-2 text-primary dark:bg-primary/20 dark:text-primary-300">
                                        <Icon name="verified" className="text-[16px]" />
                                        <span className="text-sm font-semibold">已接种疫苗</span>
                                    </div>
                                )}
                                {pet.tags.includes('已绝育') && (
                                    <div className="flex items-center gap-1.5 rounded-full bg-green-100 px-4 py-2 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                                        <Icon name="medical_services" className="text-[16px]" />
                                        <span className="text-sm font-semibold">已绝育</span>
                                    </div>
                                )}
                                {pet.tags.includes('对孩子友好') && (
                                    <div className="flex items-center gap-1.5 rounded-full bg-blue-50 px-4 py-2 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
                                        <Icon name="child_care" className="text-[16px]" />
                                        <span className="text-sm font-semibold">对孩子友好</span>
                                    </div>
                                )}
                                {pet.tags.includes('活泼好动') && (
                                    <div className="flex items-center gap-1.5 rounded-full bg-orange-50 px-4 py-2 text-orange-600 dark:bg-orange-900/30 dark:text-orange-300">
                                        <Icon name="pets" className="text-[16px]" />
                                        <span className="text-sm font-semibold">活泼好动</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Gallery */}
                    {gallery.length > 0 && (
                        <div className="mb-8">
                            <h3 className="mb-3 text-lg font-bold text-text-main dark:text-white">相册</h3>
                            <div className="flex w-full overflow-x-auto pb-2 scrollbar-hide gap-3 snap-x no-scrollbar">
                                {gallery.map((img, idx) => (
                                    <div key={idx} className="snap-start shrink-0 flex flex-col gap-2 w-28">
                                        <div
                                            className="w-full aspect-[3/4] bg-cover bg-center rounded-xl shadow-sm"
                                            style={{ backgroundImage: `url('${img}')` }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Owner Info */}
                    {owner && (
                        <div className="mb-8 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="relative h-12 w-12 rounded-full bg-gray-200 overflow-hidden">
                                    <div
                                        className="h-full w-full bg-cover bg-center"
                                        style={{ backgroundImage: `url('${owner.image}')` }}
                                    />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-text-main dark:text-white">{owner.name}</h4>
                                    <p className="text-xs text-text-sub">{owner.shelter}</p>
                                </div>
                            </div>
                            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-300">
                                <Icon name="chat" className="text-[20px]" />
                            </button>
                        </div>
                    )}

                    {/* About */}
                    <div className="mb-10">
                        <h3 className="mb-3 text-lg font-bold text-text-main dark:text-white">关于{pet.name}</h3>
                        <p className="text-base font-normal leading-relaxed text-text-sub dark:text-gray-400 whitespace-pre-line">
                            {description}
                        </p>
                    </div>
                    <div className="h-8"></div>
                </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-30 bg-white/90 dark:bg-[#221910]/90 backdrop-blur-lg px-6 py-4 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onToggleFavorite}
                        className={`group flex h-14 w-14 shrink-0 items-center justify-center rounded-full border shadow-sm transition-all active:scale-95 
              ${isFavorite
                                ? 'border-red-200 bg-red-50 text-red-500 dark:bg-red-900/20 dark:border-red-900 dark:text-red-400'
                                : 'border-gray-200 bg-white text-gray-400 dark:border-gray-700 dark:bg-surface-dark dark:text-gray-500 hover:text-red-500 hover:border-red-200 dark:hover:text-red-500'
                            }`}
                    >
                        <Icon name="favorite" filled={isFavorite} className="text-[28px] group-hover:fill-current" />
                    </button>
                    <button
                        onClick={onAdopt}
                        className="flex h-14 flex-1 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 transition-transform active:scale-95 font-bold text-lg tracking-wide hover:bg-primary-dark"
                    >
                        申请领养
                    </button>
                </div>
            </div>
        </div>
    );
};
