import React, { useState } from 'react';
import { Icon } from './Icon';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLogin: (email: string, password: string) => Promise<void>;
    onRegister: (email: string, password: string, username: string) => Promise<void>;
}

export const LoginModal: React.FC<LoginModalProps> = ({
    isOpen,
    onClose,
    onLogin,
    onRegister,
}) => {
    const [isLoginMode, setIsLoginMode] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            if (isLoginMode) {
                await onLogin(email, password);
            } else {
                await onRegister(email, password, username);
            }
            onClose();
            setEmail('');
            setPassword('');
            setUsername('');
        } catch (err: any) {
            setError(err.message || '操作失败，请重试');
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLoginMode(!isLoginMode);
        setError(null);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* 遮罩层 */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* 弹窗内容 */}
            <div className="relative w-full max-w-sm bg-white dark:bg-card-dark rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                {/* 头部 */}
                <div className="relative px-6 pt-8 pb-4 text-center bg-gradient-to-b from-primary/10 to-transparent">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                        <Icon name="close" className="text-gray-500 text-[20px]" />
                    </button>

                    <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30">
                        <Icon name="pets" className="text-white text-[32px]" />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {isLoginMode ? '欢迎回来' : '创建账户'}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {isLoginMode ? '登录以访问您的收藏和申请' : '注册开启您的领养之旅'}
                    </p>
                </div>

                {/* 表单 */}
                <form onSubmit={handleSubmit} className="px-6 pb-8 pt-4 space-y-4">
                    {/* 错误提示 */}
                    {error && (
                        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30">
                            <p className="text-sm text-red-600 dark:text-red-400 text-center">{error}</p>
                        </div>
                    )}

                    {/* 用户名（仅注册时） */}
                    {!isLoginMode && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                用户名
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Icon name="person" className="text-gray-400 text-[20px]" />
                                </div>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="输入您的用户名"
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    required={!isLoginMode}
                                />
                            </div>
                        </div>
                    )}

                    {/* 邮箱 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            邮箱地址
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Icon name="mail" className="text-gray-400 text-[20px]" />
                            </div>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                required
                            />
                        </div>
                    </div>

                    {/* 密码 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            密码
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Icon name="lock" className="text-gray-400 text-[20px]" />
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                required
                                minLength={6}
                            />
                        </div>
                    </div>

                    {/* 提交按钮 */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-full bg-primary hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed text-[#181611] font-bold text-base shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-[#181611]/20 border-t-[#181611] rounded-full animate-spin" />
                                <span>处理中...</span>
                            </>
                        ) : (
                            <span>{isLoginMode ? '登录' : '注册'}</span>
                        )}
                    </button>

                    {/* 切换模式 */}
                    <div className="text-center pt-2">
                        <button
                            type="button"
                            onClick={toggleMode}
                            className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
                        >
                            {isLoginMode ? '没有账户？点击注册' : '已有账户？点击登录'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
