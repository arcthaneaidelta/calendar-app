import { useState } from "react";
import { 
  format, 
  startOfWeek, 
  addDays, 
  startOfMonth, 
  endOfMonth, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths,
  eachDayOfInterval,
  isToday
} from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Clock, 
  User, 
  MapPin,
  Filter,
  MoreVertical
} from "lucide-react";
import { cn } from "../lib/utils";
import { BookingModal } from "../components/BookingModal";
import { useModalStore } from "../store/useModalStore";

const CLASSES = [
  { id: 1, title: "Physics Advanced", type: "science", time: "09:00 AM", duration: "90 min", instructor: "Michael Vance", students: 12, color: "blue", day: new Date() },
  { id: 2, title: "Math 101", type: "math", time: "11:30 AM", duration: "60 min", instructor: "Sarah Chen", students: 8, color: "emerald", day: addDays(new Date(), 1) },
  { id: 3, title: "Chemistry Lab", type: "science", time: "02:00 PM", duration: "120 min", instructor: "Alex Sterling", students: 15, color: "indigo", day: addDays(new Date(), 2) },
  { id: 4, title: "Literature", type: "humanities", time: "10:00 AM", duration: "60 min", instructor: "Emma Wilson", students: 10, color: "purple", day: addDays(new Date(), 3) },
];

export const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<"month" | "week">("month");
  const [selectedDay, setSelectedDay] = useState(new Date());
  const openBooking = useModalStore((state) => state.openBooking);

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentDate)),
    end: endOfWeek(endOfMonth(currentDate)),
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            {format(currentDate, "MMMM yyyy")}
          </h1>
          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1">
             <button 
               onClick={prevMonth}
               className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-md transition-all"
             >
               <ChevronLeft className="w-4 h-4" />
             </button>
             <button 
               onClick={() => setCurrentDate(new Date())}
               className="px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-all border-x border-zinc-800"
             >
               Today
             </button>
             <button 
               onClick={nextMonth}
               className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-md transition-all"
             >
               <ChevronRight className="w-4 h-4" />
             </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-1 flex">
            <button 
              onClick={() => setView("month")}
              className={cn(
                "px-4 py-1.5 text-xs font-medium rounded-md transition-all",
                view === "month" ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              Month
            </button>
            <button 
              onClick={() => setView("week")}
              className={cn(
                "px-4 py-1.5 text-xs font-medium rounded-md transition-all",
                view === "week" ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              Week
            </button>
          </div>
          <button className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-all">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button 
            onClick={openBooking}
            className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            <Plus className="w-4 h-4" />
            New Booking
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Calendar Grid */}
        <div className="lg:col-span-3 bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm">
          <div className="grid grid-cols-7 border-b border-zinc-800">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="py-4 text-center text-xs font-semibold text-zinc-500 uppercase tracking-widest">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 grid-rows-5 h-[600px]">
            {days.map((day, i) => {
              const classesOnDay = CLASSES.filter(c => isSameDay(c.day, day));
              const isCurrentMonth = isSameMonth(day, currentDate);
              const isSelected = isSameDay(day, selectedDay);

              return (
                <div 
                  key={i}
                  onClick={() => setSelectedDay(day)}
                  className={cn(
                    "relative border-r border-b border-zinc-800/50 p-3 transition-all cursor-pointer group hover:bg-zinc-800/20",
                    !isCurrentMonth && "bg-zinc-900/20",
                    isSelected && "bg-zinc-800/40"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={cn(
                      "text-xs font-medium h-6 w-6 flex items-center justify-center rounded-full transition-all",
                      isToday(day) ? "bg-blue-600 text-white" : isCurrentMonth ? "text-zinc-300" : "text-zinc-600",
                    )}>
                      {format(day, "d")}
                    </span>
                  </div>

                  <div className="space-y-1">
                    {classesOnDay.map(c => (
                      <motion.div 
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={c.id}
                        className={cn(
                          "px-2 py-1 rounded text-[10px] font-medium truncate flex items-center gap-1.5",
                          c.color === "blue" && "bg-blue-500/10 text-blue-400 border border-blue-500/20",
                          c.color === "emerald" && "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
                          c.color === "indigo" && "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20",
                          c.color === "purple" && "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                        )}
                      >
                         <div className={cn(
                           "w-1 h-1 rounded-full",
                           c.color === "blue" && "bg-blue-400",
                           c.color === "emerald" && "bg-emerald-400",
                           c.color === "indigo" && "bg-indigo-400",
                           c.color === "purple" && "bg-purple-400"
                         )} />
                         {c.title}
                      </motion.div>
                    ))}
                  </div>

                  <button className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-white transition-all">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar Mini Details */}
        <div className="space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-6 flex items-center justify-between">
               Schedule for {format(selectedDay, "MMM d")}
               <span className="text-[10px] text-zinc-500 font-normal uppercase tracking-tighter">
                 {CLASSES.filter(c => isSameDay(c.day, selectedDay)).length} Classes
               </span>
            </h3>

            <div className="space-y-4">
              <AnimatePresence mode="wait">
                {CLASSES.filter(c => isSameDay(c.day, selectedDay)).length > 0 ? (
                  CLASSES.filter(c => isSameDay(c.day, selectedDay)).map(c => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="group relative bg-zinc-800/40 border border-zinc-700/50 p-4 rounded-xl hover:bg-zinc-800/60 transition-all"
                    >
                      <button className="absolute top-2 right-2 p-1 text-zinc-600 hover:text-white transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      <h4 className="font-semibold text-white text-sm mb-3">{c.title}</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] text-zinc-400 uppercase tracking-wider">
                          <Clock className="w-3 h-3" />
                          {c.time} • {c.duration}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-zinc-400 uppercase tracking-wider">
                          <User className="w-3 h-3" />
                          {c.instructor}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-zinc-400 uppercase tracking-wider">
                          <MapPin className="w-3 h-3" />
                          Room {402 + c.id}
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-zinc-700/50 flex items-center justify-between">
                         <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                              <img 
                                key={i}
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${c.id + i}`} 
                                className="w-6 h-6 rounded-full border-2 border-zinc-800" 
                                alt=""
                              />
                            ))}
                         </div>
                         <button className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.1em] hover:text-blue-300 transition-colors">
                           Manage
                         </button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center text-center px-4">
                     <p className="text-sm font-medium text-zinc-500">No classes scheduled</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
