import React, { useState, useEffect } from 'react';
import { Send, X, Copy, Check, RefreshCw } from 'lucide-react';
import { useTelegramStore } from '@/store/telegram.store';

const TelegramTaps = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 daqiqa
  const { generatedCode, generateNewCode, isConnected } = useTelegramStore();

  useEffect(() => {
    if (isModalOpen && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [isModalOpen, timeLeft]);

  const handleCopy = () => {
    if (generatedCode) {
      navigator.clipboard.writeText(`/connect ${generatedCode}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const openModal = () => {
    generateNewCode();
    setTimeLeft(300);
    setIsModalOpen(true);
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className="w-full space-y-6">
      {/* Telegram Main Card */}
      <div className="bg-[#161B22]/50 border border-white/5 rounded-[2.5rem] p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-500/10 rounded-2xl">
            <Send className="w-6 h-6 text-blue-400 -rotate-12" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-white">Telegram бот</h3>
            <p className="text-gray-400 text-sm">Управляйте задачами и привычками через Telegram</p>
          </div>
        </div>

        <button 
          onClick={openModal}
          className="w-full py-4 bg-gradient-to-r from-[#7b61ff] to-[#4a90e2] hover:opacity-90 rounded-2xl text-white font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          <Send className="w-5 h-5" />
          Подключить Telegram
        </button>
      </div>

      {/* Connection Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="bg-[#0D1117] border border-white/10 w-full max-w-md rounded-[2rem] p-8 relative shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute right-6 top-6 text-gray-500 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-semibold text-white mb-6">Подключить Telegram</h3>
            
            <div className="space-y-6">
              <div className="space-y-3 text-gray-400 text-sm">
                <p>Следуйте инструкциям для подключения:</p>
                <ol className="list-decimal ml-4 space-y-2">
                  <li>Нажмите кнопку "Сгенерировать код"</li>
                  <li>Откройте Telegram и найдите бота <span className="text-blue-400">@mydaybest_bot</span></li>
                  <li>Отправьте команду: <code className="bg-white/5 px-2 py-0.5 rounded text-blue-300">/connect КОД</code></li>
                </ol>
              </div>

              {/* Code Display Area */}
              <div className="bg-[#161B22] border border-white/5 rounded-3xl p-6 text-center space-y-2 relative group">
                <div className="text-4xl font-bold text-white tracking-[0.2em]">{generatedCode}</div>
                <p className="text-xs text-gray-500 font-mono">Код действителен: {formatTime(timeLeft)}</p>
                
                <button 
                  onClick={handleCopy}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all"
                >
                  {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-gray-400" />}
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-gray-500 ml-1">Отправьте боту:</p>
                <div className="bg-[#161B22] p-4 rounded-xl text-gray-300 font-mono text-sm border border-white/5">
                  /connect {generatedCode}
                </div>
              </div>

              <button 
                onClick={() => { generateNewCode(); setTimeLeft(300); }}
                className="w-full py-4 border border-white/10 hover:bg-white/5 rounded-2xl text-white font-medium flex items-center justify-center gap-2 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                Сгенерировать новый код
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TelegramTaps;