"use client"
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, Wallet, Eye, EyeOff } from 'lucide-react';

const FinanceCards = () => {
  const { t } = useTranslation();
  // Har bir karta uchun alohida ko'rinish holati
  const [visibility, setVisibility] = useState({
    income: false,
    expense: false,
    balance: false,
  });

  // Ma'lumotlar (Bular backenddan kelishi mumkin)
  const data = [
    {
      id: 'income',
      titleKey: 'finance.cards.income',
      value: '4,500.00',
      icon: TrendingUp,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      id: 'expense',
      titleKey: 'finance.cards.expenses',
      value: '2,100.50',
      icon: TrendingDown,
      color: 'text-rose-500',
      bgColor: 'bg-rose-500/10',
    },
    {
      id: 'balance',
      titleKey: 'finance.cards.balance',
      value: '2,399.50',
      icon: Wallet,
      color: 'text-primary', // Sizning --primary rangingiz
      bgColor: 'bg-primary/10',
    },
  ];

  const toggleVisibility = (id: string) => {
    setVisibility((prev) => ({ ...prev, [id]: !prev[id as keyof typeof visibility] }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {data.map((item) => {
        const Icon = item.icon;
        const isVisible = visibility[item.id as keyof typeof visibility];

        return (
          <div
            key={item.id}
            onClick={() => toggleVisibility(item.id)}
            className="group relative overflow-hidden rounded-2xl border border-border bg-secondary/10 p-5 cursor-pointer transition-all duration-300 hover:border-primary/30 hover:bg-secondary/20 hover:shadow-2xl hover:shadow-primary/5 active:scale-95"
          >
            {/* Hoverda chiqadigan nur effekti */}
            <div className="absolute -inset-px bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex items-center gap-4 relative z-10">
              {/* Ikonka doirasi */}
              <div className={`p-3 rounded-xl ${item.bgColor} ${item.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                <Icon size={24} />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {t(item.titleKey)}
                  </span>
                  {isVisible ? (
                    <Eye size={14} className="text-muted-foreground/50" />
                  ) : (
                    <EyeOff size={14} className="text-muted-foreground/50" />
                  )}
                </div>

                <div className="mt-1 flex items-center gap-1">
                  <span className={`text-xl font-bold tracking-tight transition-all duration-300 ${isVisible ? 'blur-0' : 'blur-md select-none opacity-50'}`}>
                    {isVisible ? `${item.value} $` : '••••••'}
                  </span>
                  {!isVisible && (
                    <span className="text-xs text-primary/60 font-medium animate-pulse">
                      Tap to view
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Pastki progress chizig'i hover bo'lganda kengayadi */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
          </div>
        );
      })}
    </div>
  );
};

export default FinanceCards;