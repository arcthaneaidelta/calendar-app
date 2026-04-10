import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Calendar as CalendarIcon, 
  Users, 
  Activity, 
  Settings, 
  LogOut,
  ChevronLeft,
  Search,
  Plus
} from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useModalStore } from "../store/useModalStore";
import { cn } from "../lib/utils";

const NavItem = ({ 
  icon: Icon, 
  label, 
  active = false, 
  collapsed = false,
  onClick 
}: any) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
      active 
        ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.1)]" 
        : "text-zinc-500 hover:text-white hover:bg-zinc-900"
    )}
  >
    <Icon className={cn("w-5 h-5 flex-shrink-0", active ? "text-black" : "text-zinc-500 group-hover:text-white")} />
    {!collapsed && (
      <motion.span 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-sm font-medium"
      >
        {label}
      </motion.span>
    )}
    {active && !collapsed && (
      <motion.div 
        layoutId="active-pill"
        className="absolute right-2 w-1 h-4 bg-black rounded-full"
      />
    )}
    {collapsed && (
      <div className="absolute left-full ml-4 px-2 py-1 bg-zinc-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap z-50">
        {label}
      </div>
    )}
  </button>
);

export const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuthStore();
  const openBooking = useModalStore((state) => state.openBooking);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "calendar", label: "Calendar", icon: CalendarIcon },
    { id: "students", label: "Students", icon: Users },
    { id: "activity", label: "Activity Log", icon: Activity },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <motion.div
      animate={{ width: collapsed ? 80 : 260 }}
      className="h-screen bg-[#09090b] border-r border-zinc-800 flex flex-col p-4 relative transition-all duration-300 ease-[0.16, 1, 0.3, 1]"
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 bg-zinc-900 border border-zinc-800 rounded-full p-1 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all z-50"
      >
        <ChevronLeft className={cn("w-4 h-4 transition-transform duration-300", collapsed && "rotate-180")} />
      </button>

      {/* Logo */}
      <div className={cn("flex items-center gap-3 px-2 mb-10 transition-all", collapsed ? "justify-center" : "justify-start")}>
        <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-black font-bold text-lg">V</span>
        </div>
        {!collapsed && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold tracking-tight text-white"
          >
            Vantage
          </motion.span>
        )}
      </div>

      {!collapsed && (
        <div className="px-2 mb-6">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
              <input 
                placeholder="Search..." 
                className="w-full bg-zinc-900/50 border border-zinc-800/50 rounded-lg py-2 pl-9 pr-4 text-xs text-zinc-400 focus:outline-none focus:border-zinc-700 transition-all"
              />
           </div>
        </div>
      )}

      {/* Nav Items */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            {...item}
            active={activeTab === item.id}
            collapsed={collapsed}
            onClick={() => setActiveTab(item.id)}
          />
        ))}
      </nav>

      {/* Booking Quick Action */}
      {!collapsed && (
        <motion.button
          onClick={openBooking}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mb-8 w-full bg-blue-600/10 border border-blue-500/20 text-blue-400 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium hover:bg-blue-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          New Booking
        </motion.button>
      )}

      {/* User Session */}
      <div className="pt-4 border-t border-zinc-800 mt-auto">
        <div className={cn("flex items-center gap-3 px-2 py-2 mb-2", collapsed ? "justify-center" : "justify-start")}>
          <img 
            src={user?.avatar} 
            alt={user?.name} 
            className="h-8 w-8 rounded-full border border-zinc-700" 
          />
          {!collapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 min-w-0"
            >
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{user?.role?.replace('_', ' ')}</p>
            </motion.div>
          )}
        </div>
        <button
          onClick={logout}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-400/5 transition-all group",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="text-sm font-medium">Log out</span>}
        </button>
      </div>
    </motion.div>
  );
};
