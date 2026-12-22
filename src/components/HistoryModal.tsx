import React from 'react';
import { SAMPLE_HISTORY } from '../data/seedData';
import { FieldProfile } from '../types';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectHistory: (updates: Partial<FieldProfile>) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  onSelectHistory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 shadow-2xl border border-[#c2c9bb]/40 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center border-b border-[#eceeec] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#e6e9e7] flex items-center justify-center text-[#154212]">
              <span className="material-symbols-outlined text-[22px]">history</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#191c1b]">Geçmiş Analizler</h3>
              <p className="text-xs text-[#72796e]">Daha önce kaydedilmiş tohum analizleriniz</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#72796e] hover:bg-[#eceeec] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="space-y-3">
          {SAMPLE_HISTORY.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                onSelectHistory({
                  city: item.location.split('/')[0].trim(),
                  district: item.location.split('/')[1]?.trim() || '',
                  altitude: parseInt(item.altitude) || 850,
                  soilType: item.soil.toLowerCase().includes('killi') ? 'killi' : 'tinli',
                  isDefined: true,
                });
                onClose();
              }}
              className="p-4 bg-[#f8faf8] hover:bg-[#f2f4f2] border border-[#c2c9bb]/50 rounded-2xl transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-semibold text-[#72796e] uppercase tracking-wider">
                    {item.date}
                  </span>
                  <h4 className="text-sm font-bold text-[#191c1b] group-hover:text-[#154212] transition-colors">
                    {item.title}
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#bcf0ae] text-[#002201] text-[11px] font-bold">
                  %{item.matchRate} Eşleşme
                </span>
              </div>

              <div className="mt-2 flex items-center gap-3 text-xs text-[#42493e]">
                <span>Toprak: {item.soil}</span>
                <span>•</span>
                <span>Rakım: {item.altitude}</span>
              </div>

              <div className="mt-2 pt-2 border-t border-[#eceeec] flex justify-between items-center text-xs">
                <span className="text-[#154212] font-semibold">Önerilen: {item.topSeed}</span>
                <span className="text-[#72796e] group-hover:text-[#154212] group-hover:translate-x-0.5 transition-all">
                  Yükle →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
