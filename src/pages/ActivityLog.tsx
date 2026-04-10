import { motion } from "framer-motion";
import { 
  Activity, 
  Search, 
  Filter, 
  Download,
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  PlusCircle,
  XCircle,
  ArrowUpRight
} from "lucide-react";
import { cn } from "../lib/utils";

const LOGS = [
  { id: 1, user: "Alex Sterling", action: "created a new booking", target: "Physics Advanced for Emma Wilson", time: "2 minutes ago", type: "create" },
  { id: 2, user: "Sarah Chen", action: "marked attendance", target: "Math 101 - 8 students present", time: "14 minutes ago", type: "update" },
  { id: 3, user: "Michael Vance", action: "cancelled class", target: "Chemistry Workshop (Oct 15)", time: "45 minutes ago", type: "delete" },
  { id: 4, user: "Emma Wilson", action: "rescheduled session", target: "Literature from 10am to 2pm", time: "1 hour ago", type: "update" },
  { id: 5, user: "Alex Sterling", action: "added new admin", target: "David Operations", time: "3 hours ago", type: "create" },
  { id: 6, user: "David Operations", action: "updated profile", target: "Sophia Lee", time: "5 hours ago", type: "update" },
  { id: 7, user: "Sarah Chen", action: "marked attendance", target: "Biology Lab - 12 students present", time: "1 day ago", type: "update" },
];

const LogIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "create": return <PlusCircle className="w-4 h-4 text-emerald-400" />;
    case "update": return <CheckCircle2 className="w-4 h-4 text-blue-400" />;
    case "delete": return <XCircle className="w-4 h-4 text-rose-400" />;
    default: return <Activity className="w-4 h-4 text-zinc-400" />;
  }
};

export const ActivityLog = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Activity Log</h1>
          <p className="text-zinc-500 text-sm">Real-time audit trail of all actions in the system.</p>
        </div>
        <button className="bg-zinc-800 border border-zinc-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-zinc-700 transition-all flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Logs
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search logs..." 
            className="w-full bg-black/40 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-700 transition-all text-sm"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-zinc-800 border border-zinc-700 text-zinc-300 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-700 transition-all">
            <Filter className="w-4 h-4" />
            Event Type
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-zinc-800 border border-zinc-700 text-zinc-300 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-700 transition-all">
            <CalendarIcon className="w-4 h-4" />
            Date Range
          </button>
        </div>
      </div>

      <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="divide-y divide-zinc-800/50">
          {LOGS.map((log, idx) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 flex items-start gap-4 hover:bg-white/5 transition-all group"
            >
              <div className={cn(
                "p-2.5 rounded-xl border border-zinc-800 shrink-0",
                log.type === "create" && "bg-emerald-500/5",
                log.type === "update" && "bg-blue-500/5",
                log.type === "delete" && "bg-rose-500/5",
              )}>
                <LogIcon type={log.type} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-bold text-white">{log.user}</span>
                  <span className="text-sm text-zinc-500">{log.action}</span>
                </div>
                <p className="text-xs text-zinc-400 mb-3 truncate font-medium">{log.target}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
                    <Clock className="w-3 h-3" />
                    {log.time}
                  </div>
                  <div className="w-1 h-1 bg-zinc-800 rounded-full" />
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
                    <Activity className="w-3 h-3" />
                    ID: EVT-92{log.id}
                  </div>
                </div>
              </div>

              <button className="opacity-0 group-hover:opacity-100 p-2 text-zinc-500 hover:text-white transition-all bg-zinc-800/50 rounded-lg">
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="p-4 bg-zinc-900/50 border-t border-zinc-800 flex justify-center">
           <button className="text-xs font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest">
             Load Older Activity
           </button>
        </div>
      </div>
    </div>
  );
};
