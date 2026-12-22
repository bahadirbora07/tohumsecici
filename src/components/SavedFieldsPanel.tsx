import React, { useEffect, useState } from 'react';
import { FieldProfile } from '../types';

type SavedField = { id: string; name: string; savedAt: string; field: FieldProfile };

interface Props {
  currentField: FieldProfile;
  onLoad: (field: FieldProfile) => void;
}

const STORAGE_KEY = 'tohum_saved_fields_v1';

export const SavedFieldsPanel: React.FC<Props> = ({ currentField, onLoad }) => {
  const [saved, setSaved] = useState<SavedField[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [name, setName] = useState(currentField.name || 'Yeni Tarlam');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }, [saved]);

  const saveCurrent = () => {
    const cleanName = name.trim();
    if (!cleanName) {
      setNotice('Lütfen araziye bir isim ver.');
      return;
    }
    const item: SavedField = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now()),
      name: cleanName,
      savedAt: new Date().toISOString(),
      field: { ...currentField, name: cleanName },
    };
    setSaved((items) => [item, ...items]);
    setName(cleanName);
    setNotice('Arazi bu cihazda kaydedildi.');
  };

  const removeSaved = (id: string) => {
    setSaved((items) => items.filter((item) => item.id !== id));
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 mt-5">
      <div className="rounded-2xl border border-[#c2c9bb] bg-white p-4 md:p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-[#e7f3e3] text-[#154212] flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">landscape</span>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-[#154212]">Kayıtlı Arazilerim</h2>
            <p className="text-xs md:text-sm text-[#596354] mt-1">Birden fazla tarlanı kaydet, istediğinde seçip bilgilerini geri yükle.</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-2">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Enter') saveCurrent(); }}
            placeholder="Örn. Köydeki 1. tarla"
            maxLength={48}
            className="min-w-0 flex-1 rounded-xl border border-[#c2c9bb] bg-[#f8faf8] px-3 py-2.5 text-sm outline-none focus:border-[#154212]"
            aria-label="Arazi adı"
          />
          <button
            onClick={saveCurrent}
            className="rounded-xl bg-[#154212] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2d5a27]"
          >
            <span className="material-symbols-outlined text-base align-middle mr-1">save</span>
            Bu araziyi kaydet
          </button>
        </div>
        {notice && <p className="mt-2 text-xs text-[#154212]" role="status">{notice}</p>}

        {saved.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[#c2c9bb] p-4 text-center text-sm text-[#72796e]">
            Henüz kayıtlı arazi yok. Yukarıdan ilk arazini kaydedebilirsin.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {saved.map((item) => (
              <article key={item.id} className="rounded-xl border border-[#d9dfd5] bg-[#f8faf8] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-[#191c1b] truncate">{item.name}</h3>
                    <p className="mt-1 text-xs text-[#596354]">
                      {[item.field.city, item.field.district].filter(Boolean).join(' / ') || 'Konum belirtilmedi'}
                    </p>
                    <p className="text-xs text-[#596354] mt-0.5">
                      {item.field.areaDekar || '—'} dekar · {item.field.soilType || 'Toprak belirtilmedi'} · {item.field.hasIrrigation ? 'Sulu' : 'Kıraç / bilinmiyor'}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-[#56804d]">agriculture</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => { onLoad({ ...item.field }); setNotice(item.name + ' yüklendi.'); }} className="flex-1 rounded-lg bg-[#e2f0dd] px-3 py-2 text-xs font-bold text-[#154212] hover:bg-[#d2e8ca]">
                    Bu araziyi aç
                  </button>
                  <button onClick={() => removeSaved(item.id)} className="rounded-lg border border-[#d5bdb4] px-3 py-2 text-xs font-semibold text-[#8b3d2c] hover:bg-[#fff1ec]" aria-label={item.name + ' kaydını sil'}>
                    Sil
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="mt-3 text-[11px] text-[#72796e]">Not: Kayıtlar şu an yalnızca bu tarayıcıda ve cihazda saklanır. Başka cihazlarda görünmez.</p>
      </div>
    </section>
  );
};
