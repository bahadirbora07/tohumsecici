import React from 'react';
import { TabType } from '../types';

interface BottomNavBarProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentTab, onTabChange }) => {
  return (
    <nav
      id="bottom-navigation-bar"
      className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-2 z-50 bg-[#eceeec] border-t border-[#c2c9bb]/40 shadow-[0_-2px_10px_rgba(0,0,0,0.04)] backdrop-blur-md"
    >
      {/* Ana Sayfa */}
      <button
        id="nav-btn-home"
        onClick={() => onTabChange('home')}
        className={`flex flex-col items-center justify-center rounded-xl px-4 py-1.5 transition-all duration-200 active:scale-95 ${
          currentTab === 'home'
            ? 'bg-[#154212] text-white shadow-sm'
            : 'text-[#42493e] hover:bg-[#e6e9e7]'
        }`}
      >
        <span
          className={`material-symbols-outlined text-[24px] ${
            currentTab === 'home' ? 'fill' : ''
          }`}
        >
          home
        </span>
        <span className="text-[12px] font-medium tracking-wide mt-0.5">Ana Sayfa</span>
      </button>

      {/* AI Sohbet */}
      <button
        id="nav-btn-chat"
        onClick={() => onTabChange('chat')}
        className={`flex flex-col items-center justify-center rounded-xl px-4 py-1.5 transition-all duration-200 active:scale-95 ${
          currentTab === 'chat'
            ? 'bg-[#2d5a27] text-white shadow-sm'
            : 'text-[#42493e] hover:bg-[#e6e9e7]'
        }`}
      >
        <span
          className={`material-symbols-outlined text-[24px] ${
            currentTab === 'chat' ? 'fill' : ''
          }`}
        >
          smart_toy
        </span>
        <span className="text-[12px] font-medium tracking-wide mt-0.5">AI Sohbet</span>
      </button>

      {/* Öneriler */}
      <button
        id="nav-btn-recommendations"
        onClick={() => onTabChange('recommendations')}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1.5 transition-all duration-200 active:scale-95 ${
          currentTab === 'recommendations'
            ? 'bg-[#154212] text-white shadow-sm'
            : 'text-[#42493e] hover:bg-[#e6e9e7]'
        }`}
      >
        <span
          className={`material-symbols-outlined text-[22px] ${
            currentTab === 'recommendations' ? 'fill' : ''
          }`}
        >
          verified_user
        </span>
        <span className="text-[11px] font-medium tracking-wide mt-0.5">Öneriler</span>
      </button>

      {/* Bitki Listesi (P/N) */}
      <button
        id="nav-btn-plant-list"
        onClick={() => onTabChange('plant_list')}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1.5 transition-all duration-200 active:scale-95 ${
          currentTab === 'plant_list'
            ? 'bg-[#154212] text-white shadow-sm'
            : 'text-[#42493e] hover:bg-[#e6e9e7]'
        }`}
      >
        <span
          className={`material-symbols-outlined text-[22px] ${
            currentTab === 'plant_list' ? 'fill' : ''
          }`}
        >
          potted_plant
        </span>
        <span className="text-[11px] font-medium tracking-wide mt-0.5">Bitki Listesi</span>
      </button>
    </nav>
  );
};
