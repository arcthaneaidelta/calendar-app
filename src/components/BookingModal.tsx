import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Clock, 
  BookOpen, 
  Check,
  ChevronRight,
  Search,
  CheckCircle2
} from "lucide-react";
import { cn } from "../lib/utils";

const CLASS_TYPES = [
  { id: "math", name: "Mathematics", icon: "Σ", color: "blue" },
  { id: "science", name: "Science", icon: "⚛", color: "emerald" },
  { id: "humanities", name: "Humanities", icon: "✎", color: "purple" },
  { id: "arts", name: "Fine Arts", icon: "🎨", color: "amber" },
];

const STUDENTS = [
  { id: "1", name: "Emma Wilson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma" },
  { id: "2", name: "James Hall", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
  { id: "3", name: "Lucas Gray", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas" },
  { id: "4", name: "Sophia Lee", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia" },
];

export const BookingModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [selectedType, setSelectedType] = useState<any>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCreate = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setStep(1);
      setSelectedStudent(null);
      setSelectedType(null);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
          >
            {isSuccess ? (
              <div className="p-12 flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h3>
                <p className="text-zinc-500">The class has been successfully scheduled and student notified.</p>
              </div>
            ) : (
              <>
                {/* Progress Header */}
                <div className="px-8 pt-8 pb-4 flex items-center gap-2">
                   {[1, 2, 3].map((s) => (
                     <div key={s} className="flex-1 flex items-center">
                        <div className={cn(
                          "w-2 h-2 rounded-full transition-all duration-500",
                          step >= s ? "bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" : "bg-zinc-800"
                        )} />
                        {s < 3 && <div className={cn(
                          "flex-1 h-px transition-all duration-500",
                          step > s ? "bg-zinc-600" : "bg-zinc-800"
                        )} />}
                     </div>
                   ))}
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h3 className="text-2xl font-bold text-white tracking-tight">
                        {step === 1 && "Select Student"}
                        {step === 2 && "Class Details"}
                        {step === 3 && "Review & Confirm"}
                      </h3>
                      <p className="text-sm text-zinc-500 mt-1">
                        Step {step} of 3
                      </p>
                    </div>
                    <button 
                      onClick={onClose}
                      className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-xl transition-all"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Step 1: Select Student */}
                  {step === 1 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                       <div className="relative mb-6">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                          <input 
                            placeholder="Find a student..." 
                            className="w-full bg-black/40 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-zinc-600 transition-all focus:border-zinc-700"
                          />
                       </div>
                       <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                         {STUDENTS.map((s) => (
                           <button
                             key={s.id}
                             onClick={() => { setSelectedStudent(s); setStep(2); }}
                             className={cn(
                               "flex items-center justify-between p-4 rounded-xl border border-transparent hover:border-zinc-800 hover:bg-zinc-800/40 transition-all group",
                               selectedStudent?.id === s.id && "bg-zinc-800 border-zinc-700"
                             )}
                           >
                             <div className="flex items-center gap-3">
                                <img src={s.avatar} className="w-10 h-10 rounded-full" alt="" />
                                <span className={cn(
                                  "font-medium group-hover:text-white transition-colors",
                                  selectedStudent?.id === s.id ? "text-white" : "text-zinc-400"
                                )}>{s.name}</span>
                             </div>
                             <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400" />
                           </button>
                         ))}
                       </div>
                    </motion.div>
                  )}

                  {/* Step 2: Class Details */}
                  {step === 2 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                       <div className="grid grid-cols-2 gap-3">
                         {CLASS_TYPES.map((t) => (
                           <button
                             key={t.id}
                             onClick={() => setSelectedType(t)}
                             className={cn(
                               "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all gap-3",
                               selectedType?.id === t.id 
                                ? "bg-white border-white" 
                                : "bg-zinc-800/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800"
                             )}
                           >
                              <span className={cn(
                                "text-3xl",
                                selectedType?.id === t.id ? "text-black" : "text-white"
                              )}>{t.icon}</span>
                              <span className={cn(
                                "text-xs font-bold uppercase tracking-widest",
                                selectedType?.id === t.id ? "text-black" : "text-zinc-400"
                              )}>{t.name}</span>
                           </button>
                         ))}
                       </div>
                       
                       <div className="flex gap-4">
                         <div className="flex-1 space-y-2">
                           <label className="text-[10px] font-bold text-zinc-500 uppercase">Time Slot</label>
                           <div className="flex items-center gap-2 bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-400">
                             <Clock className="w-4 h-4" />
                             <span className="text-sm">09:00 AM - 10:30 AM</span>
                           </div>
                         </div>
                         <div className="flex-1 space-y-2">
                           <label className="text-[10px] font-bold text-zinc-500 uppercase">Duration</label>
                           <div className="flex items-center gap-2 bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-400">
                             <BookOpen className="w-4 h-4" />
                             <span className="text-sm">90 Minutes</span>
                           </div>
                         </div>
                       </div>

                       <div className="flex justify-between pt-4">
                         <button onClick={() => setStep(1)} className="text-sm text-zinc-500 hover:text-white transition-colors">Back</button>
                         <button 
                           onClick={() => setStep(3)} 
                           disabled={!selectedType}
                           className="bg-zinc-100 text-black px-8 py-3 rounded-xl font-bold text-sm hover:bg-white transition-all disabled:opacity-50 disabled:pointer-events-none"
                         >
                           Continue
                         </button>
                       </div>
                    </motion.div>
                  )}

                  {/* Step 3: Review */}
                  {step === 3 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                       <div className="bg-black/40 border border-zinc-800 rounded-2xl p-6 space-y-4">
                          <div className="flex items-center gap-4 pb-4 border-b border-zinc-800/50">
                             <img src={selectedStudent?.avatar} className="w-12 h-12 rounded-full" alt="" />
                             <div>
                                <h4 className="font-bold text-white">{selectedStudent?.name}</h4>
                                <p className="text-xs text-zinc-500">Student</p>
                             </div>
                          </div>
                          <div className="space-y-3">
                             <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-500">Class Type</span>
                                <span className="text-white font-medium">{selectedType?.name}</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-500">Date</span>
                                <span className="text-white font-medium">Tomorrow, Oct 11</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-500">Time</span>
                                <span className="text-white font-medium">09:00 AM</span>
                             </div>
                          </div>
                       </div>
                       
                       <div className="flex justify-between pt-2">
                         <button onClick={() => setStep(2)} className="text-sm text-zinc-500 hover:text-white transition-colors">Back</button>
                         <button 
                           onClick={handleCreate}
                           className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-blue-500 transition-all flex items-center gap-2"
                         >
                           Confirm Booking
                           <Check className="w-4 h-4" />
                         </button>
                       </div>
                    </motion.div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
