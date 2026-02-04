import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { useAuth } from '../hooks/useAuth';
import { submitApplication } from '../lib/api';
import { Pet } from '../types';

interface ApplicationScreenProps {
  pet?: Pet;
  onBack: () => void;
  onSuccess: () => void;
}

export const ApplicationScreen: React.FC<ApplicationScreenProps> = ({ pet, onBack, onSuccess }) => {
  const { user } = useAuth();
  const [housingType, setHousingType] = useState<string>('');
  const [hasExperience, setHasExperience] = useState<boolean | null>(null);
  const [motivation, setMotivation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      setError('请先登录');
      return;
    }

    if (!pet) {
      setError('宠物信息缺失');
      return;
    }

    if (!housingType || hasExperience === null) {
      setError('请填写所有必填项');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await submitApplication({
        userId: user.id,
        petId: pet.id,
        housingType,
        hasExperience,
        motivation,
      });
      onSuccess();
    } catch (err: any) {
      console.error('提交申请失败:', err);
      setError(err.message || '提交失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col mx-auto w-full max-w-md bg-background-light dark:bg-background-dark shadow-xl overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
        <button
          onClick={onBack}
          className="flex items-center justify-center p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <Icon name="arrow_back" className="text-text-main dark:text-white text-[24px]" />
        </button>
        <h2 className="text-lg font-bold leading-tight dark:text-white">领养申请</h2>
        <button onClick={onBack} className="text-text-sub dark:text-gray-400 text-base font-bold px-2 py-1 rounded-lg hover:bg-primary/10 transition-colors">
          取消
        </button>
      </header>

      {/* Progress */}
      <div className="px-6 py-2">
        <div className="flex w-full items-center justify-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-primary"></div>
          <div className="h-1.5 flex-1 rounded-full bg-primary"></div>
          <div className="h-1.5 flex-1 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          <div className="h-1.5 flex-1 rounded-full bg-gray-200 dark:bg-gray-700"></div>
        </div>
        <p className="text-center text-xs font-semibold text-text-sub dark:text-gray-400 mt-2">第 2 / 4 步</p>
      </div>

      <main className="flex-1 overflow-y-auto px-6 pb-24 pt-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2 dark:text-white">个人信息</h1>
          <p className="text-text-sub dark:text-gray-400 text-base">
            {pet ? `您正在申请领养 ${pet.name}，` : ''}帮助我们为您匹配最合适毛孩子。让我们了解一下您的生活方式。
          </p>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30">
            <p className="text-sm text-red-600 dark:text-red-400 text-center">{error}</p>
          </div>
        )}

        <form className="space-y-8" onSubmit={handleSubmit}>

          {/* Housing Type */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold dark:text-white">您的住房类型？</h3>
            <div className="grid grid-cols-2 gap-4">
              <label className="cursor-pointer group relative">
                <input
                  type="radio"
                  name="housing"
                  value="apartment"
                  checked={housingType === 'apartment'}
                  onChange={(e) => setHousingType(e.target.value)}
                  className="peer sr-only"
                />
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-transparent bg-white dark:bg-surface-dark p-6 shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-primary dark:peer-checked:ring-primary">
                  <Icon name="apartment" className="text-4xl text-gray-400 peer-checked:text-primary transition-colors" />
                  <span className="font-bold text-sm text-gray-600 dark:text-gray-300 peer-checked:text-primary">公寓</span>
                </div>
                <div className="absolute top-3 right-3 opacity-0 peer-checked:opacity-100 transition-opacity">
                  <Icon name="check_circle" className="text-primary text-xl" />
                </div>
              </label>
              <label className="cursor-pointer group relative">
                <input
                  type="radio"
                  name="housing"
                  value="house"
                  checked={housingType === 'house'}
                  onChange={(e) => setHousingType(e.target.value)}
                  className="peer sr-only"
                />
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-transparent bg-white dark:bg-surface-dark p-6 shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-primary dark:peer-checked:ring-primary">
                  <Icon name="home" className="text-4xl text-gray-400 peer-checked:text-primary transition-colors" />
                  <span className="font-bold text-sm text-gray-600 dark:text-gray-300 peer-checked:text-primary">别墅</span>
                </div>
                <div className="absolute top-3 right-3 opacity-0 peer-checked:opacity-100 transition-opacity">
                  <Icon name="check_circle" className="text-primary text-xl" />
                </div>
              </label>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold dark:text-white">以前养过宠物吗？</h3>
            <div className="space-y-3">
              <label className="cursor-pointer relative block">
                <input
                  type="radio"
                  name="experience"
                  checked={hasExperience === true}
                  onChange={() => setHasExperience(true)}
                  className="peer sr-only"
                />
                <div className="flex items-center gap-4 rounded-2xl border-2 border-transparent bg-white dark:bg-surface-dark p-4 shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-primary dark:peer-checked:ring-primary">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 peer-checked:bg-primary/20 transition-colors">
                    <Icon name="pets" className="text-gray-500 peer-checked:text-primary" />
                  </div>
                  <div className="flex-1">
                    <span className="block font-bold text-sm text-gray-900 dark:text-white">是，我有经验</span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">我以前养过宠物</span>
                  </div>
                  <div className="opacity-0 peer-checked:opacity-100 text-primary">
                    <Icon name="radio_button_checked" />
                  </div>
                  <div className="opacity-100 peer-checked:opacity-0 absolute right-4 text-gray-300">
                    <Icon name="radio_button_unchecked" />
                  </div>
                </div>
              </label>
              <label className="cursor-pointer relative block">
                <input
                  type="radio"
                  name="experience"
                  checked={hasExperience === false}
                  onChange={() => setHasExperience(false)}
                  className="peer sr-only"
                />
                <div className="flex items-center gap-4 rounded-2xl border-2 border-transparent bg-white dark:bg-surface-dark p-4 shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-primary dark:peer-checked:ring-primary">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 peer-checked:bg-primary/20 transition-colors">
                    <Icon name="emoji_people" className="text-gray-500 peer-checked:text-primary" />
                  </div>
                  <div className="flex-1">
                    <span className="block font-bold text-sm text-gray-900 dark:text-white">否，第一次养宠</span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">我很乐意学习！</span>
                  </div>
                  <div className="opacity-0 peer-checked:opacity-100 text-primary">
                    <Icon name="radio_button_checked" />
                  </div>
                  <div className="opacity-100 peer-checked:opacity-0 absolute right-4 text-gray-300">
                    <Icon name="radio_button_unchecked" />
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Motivation */}
          <div className="space-y-4">
            <label htmlFor="motivation" className="text-lg font-bold block dark:text-white">为什么想领养？</label>
            <div className="relative">
              <textarea
                id="motivation"
                name="motivation"
                rows={4}
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                className="w-full rounded-2xl border-0 bg-white dark:bg-surface-dark p-4 text-sm text-text-main dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10 placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-surface-dark resize-none transition-all outline-none"
                placeholder="告诉我们一些关于您生活方式的信息..."
              ></textarea>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="flex items-center justify-center gap-2 pt-4 opacity-60">
            <Icon name="lock" className="text-xs text-gray-500 dark:text-gray-400" />
            <p className="text-xs text-gray-500 dark:text-gray-400">您的信息将受到隐私保护</p>
          </div>
          <div className="h-8"></div>
        </form>
      </main>

      {/* Footer Button */}
      <div className="absolute bottom-0 left-0 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-6 border-t border-black/5 dark:border-white/5 z-20">
        <button
          onClick={handleSubmit}
          disabled={loading || !housingType || hasExperience === null}
          className="w-full flex items-center justify-center gap-2 rounded-full bg-primary py-4 px-6 text-white font-bold text-lg shadow-lg shadow-primary/30 hover:bg-primary-dark active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              <span>提交中...</span>
            </>
          ) : (
            <>
              <span>提交申请</span>
              <Icon name="arrow_forward" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
