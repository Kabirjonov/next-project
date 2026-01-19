import React from 'react'
import { useTranslation } from 'react-i18next';
import ProfileLanguageSection from '../langswitch'

export default function View() {
  const { t } = useTranslation();
  const [theme, setTheme] = React.useState('Dark');
  
  const themes = [
    { name: "Light", color: "bg-white" },
    { name: "Dark", color: "bg-[#0F1219] border-blue-500" },
    { name: "Calm Blue", color: "bg-[#E6EFFF]" },
    { name: "Forest Green", color: "bg-[#F0FFF4]" },
  ];

  return (
    <div>   
      <div className='bg-[#161B22]/50 border border-white/5 rounded-[2.5rem] p-8'>
        <h3 className='text-xl font-semibold mb-6'>
          {t("profile.appearance") || "Внешний вид"}
        </h3>

        <div className='mb-8'>
          <p className='text-gray-400 text-sm mb-4'>{t("profile.theme") || "Тема оформления"}</p>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {themes.map(t => (
              <div
                key={t.name}
                className='space-y-2 cursor-pointer group'
                onClick={() => setTheme(t.name)}
              >
                <div
                  className={`h-20 rounded-2xl border-2 transition-all ${t.color} ${theme === t.name ? "border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" : "border-white/5"}`}
                />
                <p
                  className={`text-center text-sm ${theme === t.name ? "text-white" : "text-gray-500"}`}
                >
                  {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
        <ProfileLanguageSection t={t} />
      </div> 
    </div>
  )
}
