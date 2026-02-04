import React, { useState, useEffect } from 'react';
import { Icon } from '../components/Icon';
import { IMAGES } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { getPendingApplicationCount } from '../lib/api';

interface ProfileScreenProps {
  favoriteCount?: number;
  isAuthenticated?: boolean;
  onLoginClick?: () => void;
  onLogout?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  favoriteCount = 0,
  isAuthenticated = false,
  onLoginClick,
  onLogout,
}) => {
  const { user, profile } = useAuth();
  const [pendingCount, setPendingCount] = useState(0);

  // 获取进行中的申请数量
  useEffect(() => {
    const fetchPendingCount = async () => {
      if (user) {
        try {
          const count = await getPendingApplicationCount(user.id);
          setPendingCount(count);
        } catch (error) {
          console.error('获取申请数量失败:', error);
        }
      }
    };

    fetchPendingCount();
  }, [user]);

  // 获取显示名称
  const displayName = profile?.username || user?.email?.split('@')[0] || '访客';
  const displayLocation = profile?.location || '未设置';

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden pb-24">
      {/* Header */}
      <header className="relative flex flex-col items-center pt-8 pb-6 px-4">
        {/* Abstract Background gradient */}
        <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-primary/10 to-transparent -z-10"></div>

        <div className="flex w-full flex-col gap-5 items-center">
          <div className="flex gap-4 flex-col items-center">
            <div className="relative">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 shadow-lg border-4 border-white dark:border-background-dark"
                style={{ backgroundImage: `url('${profile?.avatar_url || IMAGES.userAvatar}')` }}
              >
              </div>
              <div className="absolute bottom-1 right-1 bg-white dark:bg-stone-800 p-1.5 rounded-full shadow-sm border border-stone-100 dark:border-stone-700 flex items-center justify-center cursor-pointer">
                <Icon name="photo_camera" className="text-primary text-[20px]" />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center">
              <h1 className="text-text-main dark:text-white text-2xl font-bold leading-tight tracking-tight text-center">
                {displayName}
              </h1>
              <div className="flex items-center gap-1 mt-1 opacity-80">
                <Icon name="location_on" className="text-text-sub dark:text-stone-400 text-[18px]" />
                <p className="text-text-sub dark:text-stone-400 text-base font-medium leading-normal text-center">
                  {displayLocation}
                </p>
              </div>
            </div>
          </div>

          {isAuthenticated ? (
            <div className="flex gap-3 w-full max-w-[280px]">
              <button className="flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-full h-11 px-4 bg-primary hover:bg-orange-600 transition-colors text-white text-sm font-bold leading-normal tracking-wide shadow-md shadow-orange-200 dark:shadow-none">
                <span className="truncate">编辑资料</span>
              </button>
              <button
                onClick={onLogout}
                className="flex items-center justify-center rounded-full h-11 px-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300 text-sm font-bold"
              >
                <Icon name="logout" className="text-[20px]" />
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-11 px-6 bg-primary hover:bg-orange-600 transition-colors text-white text-sm font-bold leading-normal tracking-wide w-full max-w-[200px] shadow-md shadow-orange-200 dark:shadow-none"
            >
              <span className="truncate">登录 / 注册</span>
            </button>
          )}
        </div>
      </header>

      {/* Stats */}
      <section className="px-4 py-2">
        <div className="flex flex-wrap gap-3">
          {[
            { label: '收藏', value: favoriteCount.toString() },
            { label: '申请中', value: pendingCount.toString() },
            { label: '月数', value: isAuthenticated ? '1' : '0' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-1 min-w-[100px] flex-col gap-1 rounded-xl bg-white dark:bg-stone-800/50 border border-[#e7dbcf] dark:border-stone-700 p-4 items-center text-center shadow-sm">
              <p className="text-text-main dark:text-white text-2xl font-extrabold leading-tight">{stat.value}</p>
              <p className="text-text-sub dark:text-stone-400 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-4"></div>

      {/* Activity Section */}
      <section className="flex flex-col gap-2 px-4">
        <h3 className="text-text-main dark:text-white text-lg font-bold px-2">我的活动</h3>
        <div className="flex flex-col gap-0 bg-white dark:bg-stone-800/40 rounded-xl overflow-hidden shadow-sm border border-[#e7dbcf] dark:border-stone-700">

          <div className="flex items-center gap-4 px-4 min-h-[72px] justify-between cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors border-b border-[#f3ede7] dark:border-stone-700">
            <div className="flex items-center gap-4">
              <div className="text-primary flex items-center justify-center rounded-full bg-primary/10 shrink-0 size-12">
                <Icon name="inventory_2" className="text-[24px]" />
              </div>
              <div className="flex flex-col">
                <p className="text-text-main dark:text-white text-base font-semibold leading-normal truncate">我的申请</p>
                <p className="text-text-sub dark:text-stone-400 text-sm">查看领养状态</p>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              {pendingCount > 0 && (
                <span className="inline-flex items-center rounded-full bg-orange-100 dark:bg-orange-900/40 px-2.5 py-0.5 text-xs font-bold text-orange-700 dark:text-orange-300">
                  {pendingCount} 进行中
                </span>
              )}
              <Icon name="chevron_right" className="text-stone-400 text-[20px]" />
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 min-h-[72px] justify-between cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors border-b border-[#f3ede7] dark:border-stone-700">
            <div className="flex items-center gap-4">
              <div className="text-pink-500 flex items-center justify-center rounded-full bg-pink-50 dark:bg-pink-900/20 shrink-0 size-12">
                <Icon name="favorite" className="text-[24px] fill-current" />
              </div>
              <div className="flex flex-col">
                <p className="text-text-main dark:text-white text-base font-semibold leading-normal truncate">收藏的宠物</p>
                <p className="text-text-sub dark:text-stone-400 text-sm">{favoriteCount} 只保存的毛孩子</p>
              </div>
            </div>
            <div className="shrink-0">
              <Icon name="chevron_right" className="text-stone-400 text-[20px]" />
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 min-h-[72px] justify-between cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">
            <div className="flex items-center gap-4">
              <div className="text-blue-500 flex items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/20 shrink-0 size-12">
                <Icon name="pets" className="text-[24px]" />
              </div>
              <div className="flex flex-col">
                <p className="text-text-main dark:text-white text-base font-semibold leading-normal truncate">我的动态</p>
                <p className="text-text-sub dark:text-stone-400 text-sm">送养更新</p>
              </div>
            </div>
            <div className="shrink-0">
              <Icon name="chevron_right" className="text-stone-400 text-[20px]" />
            </div>
          </div>
        </div>
      </section>

      <div className="h-4"></div>

      {/* Settings Section */}
      <section className="flex flex-col gap-2 px-4">
        <h3 className="text-text-main dark:text-white text-lg font-bold px-2">账户设置</h3>
        <div className="flex flex-col gap-0 bg-white dark:bg-stone-800/40 rounded-xl overflow-hidden shadow-sm border border-[#e7dbcf] dark:border-stone-700">
          <div className="flex items-center gap-4 px-4 min-h-[64px] justify-between cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors border-b border-[#f3ede7] dark:border-stone-700">
            <div className="flex items-center gap-4">
              <div className="text-stone-600 dark:text-stone-300 flex items-center justify-center rounded-lg bg-stone-100 dark:bg-stone-700 shrink-0 size-10">
                <Icon name="settings" className="text-[20px]" />
              </div>
              <p className="text-text-main dark:text-white text-base font-medium leading-normal flex-1 truncate">设置</p>
            </div>
            <div className="shrink-0">
              <Icon name="chevron_right" className="text-stone-400 text-[20px]" />
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 min-h-[64px] justify-between cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">
            <div className="flex items-center gap-4">
              <div className="text-stone-600 dark:text-stone-300 flex items-center justify-center rounded-lg bg-stone-100 dark:bg-stone-700 shrink-0 size-10">
                <Icon name="help" className="text-[20px]" />
              </div>
              <p className="text-text-main dark:text-white text-base font-medium leading-normal flex-1 truncate">帮助与支持</p>
            </div>
            <div className="shrink-0">
              <Icon name="chevron_right" className="text-stone-400 text-[20px]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
