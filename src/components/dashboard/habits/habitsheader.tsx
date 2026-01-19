"use client"
import { useState, useEffect } from 'react';
import { Plus, Target, X, Sparkles, Clock, Calendar } from 'lucide-react';
import AddHabitModal from './hobitsAddForm';
import { useHabitsStore } from '@/store/habits.store';
import { useTranslation } from 'react-i18next';

export const HabitManager = () => {
  const { t } = useTranslation();
  const { addMode, habits, toggleAddMode } = useHabitsStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openAddModal = () => {
    setIsModalOpen(true);
    toggleAddMode(true);
  };

  const closeAddModal = () => {
    setIsModalOpen(false);
    toggleAddMode(false);
  };

  // Listen for custom event from dashboard
  useEffect(() => {
    const handleOpenModal = () => {
      openAddModal();
    };

    window.addEventListener('openAddHabitModal', handleOpenModal);
    
    return () => {
      window.removeEventListener('openAddHabitModal', handleOpenModal);
    };
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto p-6 space-y-6">
      {/* HEADER QISMI */}
      <div className="flex items-center justify-between p-6 bg-secondary rounded-[2.5rem] border border-border/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="p-3 rounded-full bg-indigo-500/10 text-indigo-400">
              <Target size={28} />
            </div>
            <div className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 rounded-full border-2 border-[#09090b]">
              <Sparkles size={10} className="text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t('navigation.habits')}</h2>
            <p className="text-sm text-gray-500">{habits.length} {t('habits.count')} • {t('habits.today')}</p>
          </div>
        </div>

        <button 
          onClick={openAddModal}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8B77EB] to-[#6366F1] text-white font-semibold shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all"
        >
          <Plus size={20} />
          {t('habits.add')}
        </button>
      </div>

      {/* MODAL OYNA */}
      {isModalOpen && <AddHabitModal onClose={closeAddModal} />}
    </div>
  );
};