"use client"
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Utensils, Car, House, ShoppingBag, Plus, DollarSign } from 'lucide-react';

// Ma'lumotlar strukturasi (Kelajakda backenddan shunday formatda keladi)
interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
  icon: React.ElementType;
}

// Namuna uchun ma'lumotlar (Buni backendga ulash oson bo'ladi)
const transactions: Transaction[] = [
  // { id: '1', title: 'Lanch', category: 'Еда', amount: -15.5, date: '19.01.2026', type: 'expense', icon: Utensils },
];

export const FinanceTransactionList = () => {
  const { t } = useTranslation();
  const isEmpty = transactions.length === 0;

  return (
    <div className="w-full py-4">
      {isEmpty ? (
        /* BO'SH HOLAT (Rasmda ko'rsatilganidek) */
        <div className="bg-background flex flex-col items-center justify-center py-20 rounded-[2.5rem] border border-dashed border-border/50">
          <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-secondary/10">
            <DollarSign className="w-12 h-12 text-muted-foreground/30 font-bold" />
          </div>
          <p className="text-muted-foreground text-sm font-medium tracking-wide">
            {t('finance.transactions.empty')}
          </p>
        </div>
      ) : (
        /* TRANZAKSIYALAR RO'YXATI */
        <div className="space-y-3">
          {transactions.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center justify-between p-4 rounded-2xl bg-secondary/10 border border-border hover:border-primary/30 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-background border border-border group-hover:scale-110 transition-transform">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.category} • {item.date}</p>
                </div>
              </div>
              <div className={`text-sm font-bold ${item.type === 'income' ? 'text-emerald-500' : 'text-foreground'}`}>
                {item.type === 'income' ? '+' : ''}{item.amount.toLocaleString()} $
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};