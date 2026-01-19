import { Search, Download, LayoutGrid, List } from "lucide-react";

export const TaskHeader = () => (
  <div className="flex items-center justify-between mb-6">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Задачи</h1>
      <p className="text-sm text-muted-foreground">0 задач</p>
    </div>
    <div className="flex items-center gap-2 p-1.5 bg-muted/20 rounded-2xl border border-white/5">
      <button className="p-2 hover:bg-white/5 rounded-xl transition-colors text-muted-foreground"><Search size={20} /></button>
      <button className="p-2 hover:bg-white/5 rounded-xl transition-colors text-muted-foreground"><Download size={20} /></button>
      <div className="w-[1px] h-4 bg-border mx-1" />
      <button className="p-2 bg-primary/20 text-primary rounded-xl transition-colors"><List size={20} /></button>
      <button className="p-2 hover:bg-white/5 rounded-xl transition-colors text-muted-foreground"><LayoutGrid size={20} /></button>
    </div>
  </div>
);