"use client"
import { Clock, Plus, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from 'react-i18next';
import { useHabitsStore } from '@/store/habits.store';
import { categories } from '@/constants/hobits';
import { DynamicTimePicker } from "./hobitsAddTime";

const AddHabitModal = ({ onClose }: { onClose: () => void }) => {
  const { t } = useTranslation();
  const { addHabit } = useHabitsStore();
  const [loading, setLoading] = useState(false);
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const [selectedDays, setSelectedDays] = useState(['Пн']);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Personal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    setLoading(true);
    
    // Store orqali qo'shish
    addHabit({
      title,
      category,
      days: selectedDays,
      time: '09:00 AM'
    });
    
    // Backend API chaqiruvi bu yerda bo'ladi
    setTimeout(() => {
      setLoading(false);
      onClose();
    }, 1000);
  };

  const getCategoryLabel = (categoryId: string) => {
    const categoryMap: { [key: string]: string } = {
      'Все': t('habits.categories.all'),
      'Health': t('habits.categories.health'),
      'Career': t('habits.categories.career'),
      'Family': t('habits.categories.family'),
      'Personal': t('habits.categories.personal'),
      'Finance': t('habits.categories.finance'),
      'Education': t('habits.categories.education')
    };
    return categoryMap[categoryId] || categoryId;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-secondary border border-white/10 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden">
        {/* Yopish tugmasi */}
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-white transition-colors">
          <X size={20} />
        </button>

        <h3 className="text-xl font-bold text-white mb-8">{t('habits.new')}</h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nomi */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">{t('habits.title')}</label>
            <input 
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('habits.title')}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-5 outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all text-white placeholder:text-white/20"
            />
          </div>

          {/* Kategoriya */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">{t('habits.category')}</label>
            <div className="relative group">
               <select 
                 value={category}
                 onChange={(e) => setCategory(e.target.value)}
                 className="w-full bg-secondary border border-white/10 rounded-2xl py-4 px-5 appearance-none outline-none focus:border-indigo-500/50 transition-all text-white"
               >
                  {categories.filter(cat => cat.id !== 'Все').map((cat) => (
                    <option key={cat.id} value={cat.id} >
                      {getCategoryLabel(cat.id)}
                    </option>
                  ))}
               </select>
               <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                  <Clock size={18} />
               </div>
            </div>
          </div>

          {/* Haftalik kunlar */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground ml-1">{t('habits.days')}</label>
            <div className="flex justify-between gap-2">
              {days.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day])}
                  className={`w-10 h-10 rounded-full text-xs font-bold transition-all ${
                    selectedDays.includes(day) 
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                    : 'bg-white/5 text-muted-foreground hover:bg-white/10'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Vaqt */}
          {/* <div className="space-y-2">
             <label className="text-sm font-medium text-muted-foreground ml-1">{t('habits.time')}</label>
             <div className="flex gap-3">
                <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl py-4 px-5 flex items-center justify-between text-white">
                   <span>09:00 AM</span>
                   <Clock size={18} className="text-muted-foreground" />
                </div>
                <button type="button" className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
                   <Plus size={20} className="text-indigo-400" />
                </button>
             </div>
          </div> */}
<DynamicTimePicker />
          {/* Action tugmalari */}
          <div className="flex gap-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 rounded-2xl bg-white/5 text-white font-semibold hover:bg-white/10 transition-all"
            >
              {t('habits.cancel')}
            </button>
            <button 
              disabled={loading || !title.trim()}
              className="flex-[1.5] py-4 rounded-2xl bg-gradient-to-r from-[#8B77EB] to-[#6366F1] text-white font-semibold hover:opacity-90 transition-all disabled:opacity-50"
            >
              {loading ? t('habits.creating') : t('habits.create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default AddHabitModal;