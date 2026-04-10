import { motion } from "framer-motion";
import { 
  Users, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  TrendingUp,
  ArrowUpRight,
  Clock,
  UserCheck
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { useModalStore } from "../store/useModalStore";
import { cn } from "../lib/utils";

const data = [
  { name: "Mon", bookings: 12 },
  { name: "Tue", bookings: 19 },
  { name: "Wed", bookings: 15 },
  { name: "Thu", bookings: 22 },
  { name: "Fri", bookings: 30 },
  { name: "Sat", bookings: 25 },
  { name: "Sun", bookings: 18 },
];

const StatCard = ({ title, value, change, icon: Icon, trend = "up" }: any) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon className="w-12 h-12 text-white" />
    </div>
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-zinc-800 rounded-lg">
        <Icon className="w-5 h-5 text-zinc-400" />
      </div>
      <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{title}</span>
    </div>
    <div className="flex items-end justify-between">
      <div>
        <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
        <div className={cn(
          "flex items-center gap-1 text-xs font-medium",
          trend === "up" ? "text-emerald-400" : "text-rose-400"
        )}>
          {trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
          {change}
          <span className="text-zinc-600 ml-1">vs last week</span>
        </div>
      </div>
    </div>
  </motion.div>
);

const ActivityItem = ({ user, action, time, type }: any) => (
  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-zinc-800/50 transition-all group">
    <div className="relative">
      <img src={user.avatar} className="w-10 h-10 rounded-full border border-zinc-700" alt="" />
      <div className={cn(
        "absolute -bottom-1 -right-1 p-1 rounded-full border-2 border-[#09090b]",
        type === "booking" ? "bg-blue-500" : "bg-emerald-500"
      )}>
        {type === "booking" ? <CalendarIcon className="w-2 h-2 text-white" /> : <UserCheck className="w-2 h-2 text-white" />}
      </div>
    </div>
    <div className="flex-1">
      <p className="text-sm text-zinc-300">
        <span className="font-semibold text-white">{user.name}</span> {action}
      </p>
      <div className="flex items-center gap-2 mt-1">
        <Clock className="w-3 h-3 text-zinc-600" />
        <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">{time}</span>
      </div>
    </div>
    <button className="opacity-0 group-hover:opacity-100 p-2 text-zinc-500 hover:text-white transition-all">
      <ArrowUpRight className="w-4 h-4" />
    </button>
  </div>
);

export const Dashboard = () => {
  const openBooking = useModalStore((state) => state.openBooking);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Morning, Alex</h1>
          <p className="text-zinc-500">Here's what's happening with your classes today.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="text-right mr-4">
              <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Current Time</p>
              <p className="text-sm font-medium text-white">20:13 PM</p>
           </div>
           <button 
             onClick={openBooking}
             className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
           >
             <Plus className="w-4 h-4" />
             Create Class
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Bookings" value="1,284" change="+12.5%" icon={CalendarIcon} />
        <StatCard title="Active Students" value="432" change="+3.2%" icon={Users} />
        <StatCard title="Completion Rate" value="98.2%" change="+0.4%" icon={CheckCircle2} />
        <StatCard title="Revenue" value="$12,450" change="+8.1%" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-semibold text-white">Booking Analytics</h3>
              <p className="text-xs text-zinc-500">Booking volume over the last 7 days</p>
            </div>
            <select className="bg-zinc-800 text-xs text-zinc-300 border border-zinc-700 rounded-lg px-3 py-1.5 focus:outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10}
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#18181b', 
                    border: '1px solid #27272a',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorBookings)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
            <button className="text-xs text-zinc-500 hover:text-white transition-colors">View All</button>
          </div>
          <div className="space-y-4">
            <ActivityItem 
              user={{ name: "Emma Wilson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma" }}
              action="booked a Physics Advanced class"
              time="2 MINUTES AGO"
              type="booking"
            />
            <ActivityItem 
              user={{ name: "James Hall", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" }}
              action="marked attendance for Math 101"
              time="14 MINUTES AGO"
              type="attendance"
            />
            <ActivityItem 
              user={{ name: "Lucas Gray", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas" }}
              action="rescheduled Chemistry Workshop"
              time="45 MINUTES AGO"
              type="booking"
            />
            <ActivityItem 
              user={{ name: "Sophia Lee", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia" }}
              action="enrolled 5 new students"
              time="1 HOUR AGO"
              type="attendance"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Plus = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
