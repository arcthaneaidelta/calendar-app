import { Bell, HelpCircle } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

export const TopBar = ({ title }: { title: string }) => {
  const { user } = useAuthStore();

  return (
    <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-[#09090b]/50 backdrop-blur-md sticky top-0 z-30">
      <div>
        <h2 className="text-lg font-semibold text-white tracking-tight">{title}</h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-all relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#09090b]" />
        </button>
        <button className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-all">
          <HelpCircle className="w-5 h-5" />
        </button>
        <div className="h-6 w-px bg-zinc-800 mx-2" />
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-xs font-medium text-white">{user?.name}</span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">Admin</span>
          </div>
          <img 
            src={user?.avatar} 
            alt={user?.name} 
            className="h-8 w-8 rounded-full border border-zinc-700 shadow-sm"
          />
        </div>
      </div>
    </header>
  );
};
