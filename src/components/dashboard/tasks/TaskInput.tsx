import { Mic, Plus } from "lucide-react";

export const TaskInput = () => (
  <div className="flex gap-3">
    <div className="relative flex-1 group">
      <input 
        type="text" 
        placeholder="Например: завтра в 15:00 созвон с клиентом"
        className="w-full bg-muted/10 border border-border rounded-2xl py-4 px-6 outline-none focus:border-primary/50 transition-all placeholder:text-muted-foreground/50"
      />
      <button className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors">
        <Mic size={20} />
      </button>
    </div>
    <button className="bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-primary-dark)] hover:opacity-90 text-white px-6 py-4 rounded-2xl flex items-center gap-2 font-medium shadow-[var(--glow-primary)] transition-all">
      <Plus size={20} />
      <span>Создать задачу</span>
    </button>
  </div>
);