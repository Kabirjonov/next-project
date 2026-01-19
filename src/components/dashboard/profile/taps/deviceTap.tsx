import React, { useState } from 'react';
import { Plus, Watch, Info, ChevronDown } from 'lucide-react';
import { useDeviceStore } from '@/store/device.store';

const DeviceTab = () => {
  const { devices, addDevice } = useDeviceStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Form statelari
  const [formData, setFormData] = useState({
    type: 'Apple Watch',
    deviceId: '',
    name: ''
  });

  const handleSave = () => {
    if (formData.deviceId && formData.name) {
      addDevice({ ...formData, id: Date.now() });
      setIsFormOpen(false);
      setFormData({ type: 'Apple Watch', deviceId: '', name: '' });
    }
  };

  return (
    <div className='bg-[#161B22]/50 border border-white/5 rounded-[2.5rem] p-8 space-y-6 animate-in fade-in duration-500'>
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Watch className="w-6 h-6 text-white" />
            <h2 className="text-2xl font-semibold text-white">Смарт-часы</h2>
          </div>
          <p className="text-gray-400 text-sm">
            Подключите свои смарт-часы для автоматической синхронизации
          </p>
        </div>
        
        {!isFormOpen && (
          <button 
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-[#7b61ff] to-[#4a90e2] hover:opacity-90 transition-all px-6 py-2.5 rounded-2xl text-white font-medium shadow-lg shadow-indigo-500/20"
          >
            <Plus className="w-5 h-5" />
            Добавить
          </button>
        )}
      </div>

      {/* Dinamik Forma (Rasmda ko'rsatilgan qism) */}
      {isFormOpen && (
        <div className="bg-[#0D1117]/80 border border-white/5 rounded-3xl p-6 space-y-6 animate-in zoom-in-95 duration-300">
          <div className="grid gap-6">
            {/* Tip ustroystva */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Тип устройства</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">⌚</div>
                <select 
                  className="w-full bg-[#090C10] border border-gray-800 text-white rounded-xl py-3 px-10 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option>Apple Watch</option>
                  <option>Samsung Galaxy Watch</option>
                  <option>Garmin</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              </div>
            </div>

            {/* ID ustroystva */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">ID устройства</label>
              <input 
                type="text"
                placeholder="Введите ID вашего устройства"
                className="w-full bg-[#090C10] border border-gray-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 placeholder:text-gray-600"
                value={formData.deviceId}
                onChange={(e) => setFormData({...formData, deviceId: e.target.value})}
              />
              <p className="text-[11px] text-gray-500">ID можно найти в настройках приложения вашего устройства</p>
            </div>

            {/* Nazvaniye */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Название</label>
              <input 
                type="text"
                placeholder="Мои Apple Watch"
                className="w-full bg-[#090C10] border border-gray-800 text-white rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button 
              onClick={handleSave}
              className="px-8 py-3 bg-[#5D5FEF] hover:bg-[#4d4fcf] text-white rounded-2xl font-medium transition-colors"
            >
              Подключить
            </button>
            <button 
              onClick={() => setIsFormOpen(false)}
              className="px-8 py-3 bg-[#111116] border border-gray-800 text-white rounded-2xl font-medium hover:bg-gray-800 transition-colors"
            >
              Отмена
            </button>
          </div>
        </div>
      )}

      {/* Empty State (Faqat qurilma yo'q bo'lsa chiqadi) */}
      {!isFormOpen && devices.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 space-y-4">
          <div className="bg-gray-800/20 p-6 rounded-full">
            <Watch className="w-12 h-12 text-gray-600" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-medium text-white mb-1">У вас пока нет подключенных устройств</h3>
            <p className="text-gray-500">Нажмите "Добавить" чтобы подключить смарт-часы</p>
          </div>
        </div>
      )}

      {/* Ro'yxat (Agar qurilma qo'shilsa) */}
      {devices.length > 0 && (
        <div className="grid gap-4">
          {devices.map((device) => (
            <div key={device.id} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <div className="p-2 bg-indigo-500/10 rounded-lg"><Watch className="text-indigo-400" /></div>
                  <div>
                    <p className="text-white font-medium">{device.name}</p>
                    <p className="text-xs text-gray-500">{device.type} • ID: {device.deviceId}</p>
                  </div>
               </div>
               <span className="text-xs text-green-500 bg-green-500/10 px-2 py-1 rounded-md">Подключено</span>
            </div>
          ))}
        </div>
      )}

      {/* Instruction */}
      <div className="bg-gray-900/30 border border-gray-800/50 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <Info className="w-6 h-6 text-indigo-400 mt-1" />
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-white">Как подключить устройство?</h4>
            <ol className="space-y-3 text-gray-400 text-sm list-decimal ml-4">
              <li>Откройте приложение вашего смарт-часов</li>
              <li>Найдите раздел "Настройки" или "Интеграции"</li>
              <li>Скопируйте <span className="text-indigo-400">Device ID</span> из настроек</li>
              <li>Вставьте ID в форму выше и нажмите "Подключить"</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceTab;