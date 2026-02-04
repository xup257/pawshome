import React from 'react';
import { Icon } from './Icon';
import { Screen } from '../types';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const getIconClass = (screen: Screen) => 
    activeScreen === screen ? "text-white" : "text-gray-400 group-hover:text-white";
  
  const getContainerClass = (screen: Screen) =>
    activeScreen === screen ? "bg-primary size-10 rounded-full flex items-center justify-center transition-all duration-300" : "";

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50">
      <nav className="bg-gray-900 dark:bg-card-dark text-white backdrop-blur-lg bg-opacity-90 dark:bg-opacity-90 rounded-full h-16 shadow-2xl flex items-center justify-between px-2">
        <button onClick={() => onNavigate('home')} className="flex flex-col items-center justify-center w-full h-full gap-1 group">
          <div className={activeScreen === 'home' ? getContainerClass('home') : ''}>
            <Icon name="home" className={`${getIconClass('home')} text-[24px]`} />
          </div>
        </button>
        <button onClick={() => {}} className="flex flex-col items-center justify-center w-full h-full gap-1 group">
          <Icon name="search" className="text-gray-400 hover:text-white transition-colors text-[24px]" />
        </button>
        <button onClick={() => {}} className="flex flex-col items-center justify-center w-full h-full gap-1 group">
           <Icon name="chat_bubble_outline" className="text-gray-400 hover:text-white transition-colors text-[24px]" />
        </button>
        <button onClick={() => onNavigate('profile')} className="flex flex-col items-center justify-center w-full h-full gap-1 group">
           <div className={activeScreen === 'profile' ? getContainerClass('profile') : ''}>
             <Icon name={activeScreen === 'profile' ? "person" : "person_outline"} className={`${getIconClass('profile')} text-[24px]`} />
           </div>
        </button>
      </nav>
    </div>
  );
};
