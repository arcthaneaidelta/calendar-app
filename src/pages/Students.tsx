import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Search, 
  Plus, 
  Filter, 
  MoreVertical, 
  Mail, 
  GraduationCap
} from "lucide-react";
import { cn } from "../lib/utils";
import { StudentProfile } from "../components/StudentProfile";

const STUDENTS = [
  { id: "STU-001", name: "Emma Wilson", email: "emma.w@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma", phone: "+1 (555) 012-3456", grade: "Grade 12", attendance: 98, lastClass: "Physics Advanced" },
  { id: "STU-002", name: "James Hall", email: "j.hall@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James", phone: "+1 (555) 012-3457", grade: "Grade 11", attendance: 85, lastClass: "Math 101" },
  { id: "STU-003", name: "Lucas Gray", email: "l.gray@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas", phone: "+1 (555) 012-3458", grade: "Grade 12", attendance: 92, lastClass: "Chemistry Lab" },
  { id: "STU-004", name: "Sophia Lee", email: "s.lee@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia", phone: "+1 (555) 012-3459", grade: "Grade 10", attendance: 100, lastClass: "Literature" },
  { id: "STU-005", name: "Oliver Scott", email: "o.scott@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver", phone: "+1 (555) 012-3460", grade: "Grade 11", attendance: 78, lastClass: "History" },
];

export const Students = () => {
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const filteredStudents = STUDENTS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Student Directory</h1>
          <p className="text-zinc-500 text-sm">Manage student profiles, attendance, and performance.</p>
        </div>
        <button className="bg-white text-black px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-lg">
          <Plus className="w-4 h-4" />
          Add Student
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search students by name or ID..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/40 border border-zinc-800 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-700 transition-all text-sm"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-zinc-800 border border-zinc-700 text-zinc-300 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-700 transition-all">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <div className="h-8 w-px bg-zinc-800 hidden md:block mx-1" />
          <p className="text-xs text-zinc-500 font-medium whitespace-nowrap">
            Showing <span className="text-white">{filteredStudents.length}</span> results
          </p>
        </div>
      </div>

      {/* Table / Grid */}
      <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/50">
              <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Student</th>
              <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Grade</th>
              <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Attendance</th>
              <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Last Class</th>
              <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {filteredStudents.map((s) => (
              <motion.tr 
                key={s.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group hover:bg-zinc-800/20 transition-all cursor-pointer"
                onClick={() => { setSelectedStudent(s); setIsPanelOpen(true); }}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={s.avatar} className="w-10 h-10 rounded-full border border-zinc-800" alt="" />
                    <div>
                      <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">{s.name}</p>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">{s.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-800/50 border border-zinc-700/50">
                    <GraduationCap className="w-3 h-3 text-zinc-400" />
                    <span className="text-xs font-medium text-zinc-300">{s.grade}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-[100px] h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${s.attendance}%` }}
                        className={cn(
                          "h-full rounded-full",
                          s.attendance > 90 ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]" : 
                          s.attendance > 80 ? "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]" : 
                          "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]"
                        )}
                      />
                    </div>
                    <span className="text-xs font-bold text-zinc-400 w-8">{s.attendance}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-xs text-zinc-400">{s.lastClass}</p>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                     <button className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                        <Mail className="w-4 h-4" />
                     </button>
                     <button className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all">
                        <MoreVertical className="w-4 h-4" />
                     </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filteredStudents.length === 0 && (
          <div className="p-20 flex flex-col items-center justify-center text-center">
            <div className="p-4 bg-zinc-900 rounded-full mb-4">
               <Search className="w-8 h-8 text-zinc-700" />
            </div>
            <h4 className="text-white font-semibold">No students found</h4>
            <p className="text-zinc-500 text-sm mt-1">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      <StudentProfile 
        student={selectedStudent} 
        isOpen={isPanelOpen} 
        onClose={() => setIsPanelOpen(false)} 
      />
    </div>
  );
};
