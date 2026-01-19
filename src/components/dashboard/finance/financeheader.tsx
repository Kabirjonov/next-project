"use client";
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, ArrowLeftRight, ChevronDown } from 'lucide-react';

export const FinanceHeader = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const currencies = ['USD', 'EUR', 'UZS', 'RUB'];

  return (
    <>
      <div className="flex items-center justify-between gap-4 px-3">
        <h1 className="text-2xl font-semibold text-foreground">{t('finance.title')}</h1>
        <div className="flex items-center gap-3">
          {/* Kurslar tugmasi */}
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors text-sm font-medium">
            <ArrowLeftRight className="w-4 h-4 text-primary" />
            <span>{t('finance.rates')}</span>
          </button>

          {/* Dinamik Select (Valyuta) */}
          <div className="relative">
            <button 
              onClick={() => setIsSelectOpen(!isSelectOpen)}
              className="flex items-center gap-3 px-4 py-2 rounded-xl border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors text-sm font-medium min-w-[100px] justify-between"
            >
              <span>{currency}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isSelectOpen ? 'rotate-180' : ''}`} />
            </button>

            {isSelectOpen && (
              <div className="absolute top-full mt-2 right-0 w-full bg-card border bg-secondary border-border rounded-xl overflow-hidden z-50 shadow-2xl">
                {currencies.map((curr) => (
                  <div
                    key={curr}
                    onClick={() => {
                      setCurrency(curr);
                      setIsSelectOpen(false);
                    }}
                    className="px-4 py-2 hover:bg-primary/10 cursor-pointer text-sm transition-colors "
                  >
                    {curr}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Qidiruv paneli (Search Bar) */}
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('finance.search')}
          className="w-full bg-secondary/10 border border-border rounded-full py-3 pl-12 pr-4 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50"
        />
      </div>
    </>
  );
};