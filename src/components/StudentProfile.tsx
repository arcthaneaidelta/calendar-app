import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Mail, 
  Phone, 
  Award, 
  FileText,
  History,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { cn } from "../lib/utils";

interface Student {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone: string;
  grade: string;
  attendance: number;
  lastClass: string;
}

export const StudentProfile = ({ 
  student, 
  isOpen, 
  onClose 
}: { 
  student: Student | null; 
  isOpen: boolean; 
  onClose: () => void 
}) => {
  if (!student) return null;

  const history = [
    { id: 1, title: "Physics Advanced", date: "Oct 12, 2023", status: "attended", grade: "A" },
    { id: 2, title: "Math 101", date: "Oct 10, 2023", status: "attended", grade: "B+" },
    { id: 3, title: "Chemistry Lab", date: "Oct 08, 2023", status: "absent", grade: "-" },
    { id: 4, title: "Literature", date: "Oct 05, 2023", status: "attended", grade: "A-" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          
          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-lg bg-[#09090b] border-l border-zinc-800 shadow-2xl z-[70] overflow-y-auto"
          >
            <div className="p-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-white tracking-tight">Student Profile</h3>
                <button 
                  onClick={onClose}
                  className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Profile Card */}
              <div className="flex flex-col items-center text-center mb-10">
                <div className="relative mb-4">
                  <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full blur opacity-40" />
                  <img 
                    src={student.avatar} 
                    alt={student.name} 
                    className="relative w-24 h-24 rounded-full border-4 border-[#09090b] shadow-xl"
                  />
                  <div className="absolute bottom-1 right-1 bg-emerald-500 w-5 h-5 rounded-full border-4 border-[#09090b]" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">{student.name}</h2>
                <p className="text-zinc-500 text-sm mb-6 uppercase tracking-[0.1em]">{student.grade} • ID: {student.id}</p>
                
                <div className="flex items-center gap-3">
                  <button className="bg-zinc-800 text-white p-2.5 rounded-xl hover:bg-zinc-700 transition-all border border-zinc-700/50">
                    <Mail className="w-4 h-4" />
                  </button>
                  <button className="bg-zinc-800 text-white p-2.5 rounded-xl hover:bg-zinc-700 transition-all border border-zinc-700/50">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="bg-white text-black px-6 py-2.5 rounded-xl font-semibold hover:bg-zinc-200 transition-all shadow-lg">
                    Schedule New Class
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl">
                   <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Attendance</span>
                   </div>
                   <div className="text-2xl font-bold text-white">{student.attendance}%</div>
                </div>
                <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl">
                   <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4 text-amber-400" />
                      <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Avg Grade</span>
                   </div>
                   <div className="text-2xl font-bold text-white">A-</div>
                </div>
              </div>

              {/* Tabs / Content Sections */}
              <div className="space-y-8">
                <div>
                   <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2 mb-6">
                      <History className="w-4 h-4" />
                      Recent History
                   </h4>
                   <div className="space-y-4">
                      {history.map((item) => (
                        <div key={item.id} className="relative pl-8 before:absolute before:left-3 before:top-2 before:bottom-[-20px] before:w-px before:bg-zinc-800 last:before:hidden">
                           <div className={cn(
                             "absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#09090b]",
                             item.status === "attended" ? "bg-emerald-500/20" : "bg-rose-500/20"
                           )}>
                              {item.status === "attended" ? (
                                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                              ) : (
                                <AlertCircle className="w-3 h-3 text-rose-500" />
                              )}
                           </div>
                           <div className="bg-zinc-900/40 border border-zinc-800/50 p-4 rounded-xl hover:bg-zinc-900/60 transition-all group">
                              <div className="flex justify-between items-start mb-2">
                                 <div>
                                    <h5 className="text-sm font-semibold text-white">{item.title}</h5>
                                    <p className="text-[10px] text-zinc-500 mt-0.5 uppercase">{item.date}</p>
                                 </div>
                                 <div className="bg-zinc-800 text-white text-[10px] font-bold px-2 py-1 rounded">
                                    {item.grade}
                                 </div>
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                <div>
                   <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2 mb-6">
                      <FileText className="w-4 h-4" />
                      Notes
                   </h4>
                   <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                      <p className="text-sm text-zinc-400 italic leading-relaxed">
                        "Emma has shown great improvement in problem-solving during the last three sessions. She still needs to focus more on the theoretical foundations of electromagnetism."
                      </p>
                      <div className="mt-4 flex items-center gap-2">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Michael" alt="" className="w-4 h-4 rounded-full" />
                        <span className="text-[10px] text-zinc-600 font-medium whitespace-nowrap">Added by Michael Vance • 2 days ago</span>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
