"use client";
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Plus } from 'lucide-react';

export const FinanceTransactionHeader = () => {
  const { t } = useTranslation();
  
  const handleExport = () => {
    console.log("Ma'lumotlar CSV shaklida eksport qilinmoqda...");
    // Bu yerga eksport funksiyasi yoziladi
  };

  const handleAddTransaction = () => {
    console.log("Yangi tranzaksiya qo'shish oynasi ochildi");
    // Bu yerga modal ochish funksiyasi yoziladi
  };

  return (
    <div className="w-full flex items-center justify-between py-4">
      {/* Chap tomondagi sarlavha */}
      <h2 className="text-xl font-semibold text-foreground tracking-tight">
        {t('finance.transactions.title')}
      </h2>

      {/* O'ng tomondagi harakatlar tugmalari */}
      <div className="flex items-center gap-3">
        
        {/* Eksport tugmasi */}
        <button 
          onClick={handleExport}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-secondary/10 hover:bg-secondary/20 hover:border-muted-foreground/30 transition-all duration-200 active:scale-95"
        >
          <Download className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">
            {t('finance.transactions.exportCsv')}
          </span>
        </button>

        {/* Qo'shish tugmasi (Gradient bilan) */}
        <button 
          onClick={handleAddTransaction}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B77EB] to-[#6366F1] hover:from-[#7A66E0] hover:to-[#4F46E5] text-white shadow-lg shadow-indigo-500/20 transition-all duration-200 active:scale-95 group"
        >
          <Plus className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          <span className="text-sm font-semibold">
            {t('finance.transactions.add')}
          </span>
        </button>

      </div>
    </div>
  );
};