"use client"
import { Trophy, Lock } from 'lucide-react';

const AchievementTab = () => {
const achievements= [
    { id: '1', title: 'Первые шаги', description: 'Выполнено 3 дня подряд', isUnlocked: false },
    { id: '2', title: 'Звёздный старт', description: 'Выполнено 7 дней подряд', isUnlocked: false },
    { id: '3', title: 'В огне', description: 'Выполнено 14 дней подряд', isUnlocked: false },
    { id: '4', title: 'Бриллиант', description: 'Выполнено 30 дней подряд', isUnlocked: false },
    { id: '5', title: 'Король привычек', description: 'Выполнено 100 дней подряд', isUnlocked: false },
    { id: '6', title: 'Спортсмен', description: '10 спортивных тренировок', isUnlocked: false },
    { id: '7', title: 'Книголюб', description: '20 сессий чтения', isUnlocked: false },
    { id: '8', title: 'Дзен-мастер', description: '15 медитаций', isUnlocked: false },
    { id: '9', title: 'Водохлёб', description: '30 дней питья воды', isUnlocked: false },
    { id: '10', title: 'Жаворонок', description: '20 ранних подъёмов', isUnlocked: false },
  ];
  return (
    <div className="bg-card border border-white/5 rounded-[2.5rem] p-8 space-y-8 shadow-2xl">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Trophy className="w-6 h-6 text-brand-primary" />
          <h2 className="text-2xl font-semibold text-white">Достижения</h2>
        </div>
        {/* <p className="text-muted-foreground text-sm font-medium">
          {unlockedCount} из {totalAchievements} разблокировано
        </p> */}
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((item) => (
          <div
            key={item.id}
            className="group relative bg-[#1c1c24]/40 border border-white/5 rounded-3xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-[#252530]/60 hover:border-brand-primary/30 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(139,124,255,0.1)] cursor-pointer"
          >
            {/* Lock Icon with Hover Effect */}
            <div className="mb-4 p-4 bg-black/20 rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              <Lock className="w-8 h-8 text-muted-foreground transition-colors duration-300 group-hover:text-brand-primary-light" />
            </div>

            {/* Text Content */}
            <h3 className="text-white font-semibold mb-1 transition-colors duration-300 group-hover:text-brand-primary-light">
              {item.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.description}
            </p>

            {/* Subtle Glow on hover */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>

      <div className="pt-4 flex flex-col items-center space-y-2">
        <p className="text-gray-400 text-sm text-center">
          Выполняйте привычки и участвуйте в челленджах, <br />
          чтобы разблокировать достижения! 🎯
        </p>
      </div>
    </div>
  );
};

export default AchievementTab;