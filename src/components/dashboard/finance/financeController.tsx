"use client"
import { 
  ArrowLeftRight, 
  PieChart, 
  Wallet, 
  TrendingUp, 
  ArrowDownCircle, 
  BarChart3,
  LucideIcon 
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Ma'lumotlar strukturasi
interface NavItem {
  id: string;
  labelKey: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { id: 'transactions', labelKey: 'finance.tabs.transactions', icon: ArrowLeftRight },
  { id: 'analytics', labelKey: 'finance.tabs.analytics', icon: PieChart },
  { id: 'budgets', labelKey: 'finance.tabs.budgets', icon: Wallet },
  { id: 'forecast', labelKey: 'finance.tabs.forecast', icon: TrendingUp },
  { id: 'debts', labelKey: 'finance.tabs.debts', icon: ArrowDownCircle },
  { id: 'reports', labelKey: 'finance.tabs.reports', icon: BarChart3 },
];

export const FinanceController = () => {
  const { t } = useTranslation();
  // Tanlangan elementni saqlash uchun state
  const [activeTab, setActiveTab] = useState<string>('transactions');

  return (
    <div className="flex items-center justify-start  my-5">
      <nav className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-secondary/40 border border-border backdrop-blur-xl">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`
                relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl 
                transition-all duration-300 ease-out outline-none
                ${isActive 
                  ? 'bg-background text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.3)] scale-105' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}
              `}
            >
              <item.icon 
                className={`w-4 h-4 transition-colors duration-300 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`} 
              />
              
              <span className="text-sm font-medium tracking-wide whitespace-nowrap">
                {t(item.labelKey)}
              </span>

              {/* Faol bo'lganda ostidagi kichik neon glow effekti (ixtiyoriy) */}
              {isActive && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-primary/50 blur-[2px]" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};