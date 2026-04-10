import { useState } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/useAuthStore";
import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react";

export const Login = () => {
  const [email, setEmail] = useState("admin@vantage.app");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    login({
      id: "1",
      name: "Alex Sterling",
      email: "admin@vantage.app",
      role: "super_admin",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    });
    setLoading(false);
  };

  const demoUsers = [
    { name: "Alex Sterling", role: "Super Admin", email: "admin@vantage.app" },
    { name: "Sarah Chen", role: "Coordinator", email: "sarah@vantage.app" },
    { name: "Michael Vance", role: "Lead Instructor", email: "michael@vantage.app" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md p-8 relative z-10"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            <span className="text-black text-2xl font-bold">V</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-zinc-500 text-sm">Sign in to manage your schedule</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-400 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg py-3 px-10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/10 transition-all"
                placeholder="name@example.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-400 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg py-3 px-10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-white/10 transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-zinc-200 active:scale-[0.98] transition-all disabled:opacity-50 disabled:active:scale-100"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Sign In
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-12">
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#09090b] px-2 text-zinc-500">Demo Accounts</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {demoUsers.map((u) => (
              <button
                key={u.email}
                onClick={() => {
                  setEmail(u.email);
                  setPassword("password123");
                }}
                className="group flex items-center justify-between p-3 rounded-lg hover:bg-zinc-900/50 border border-transparent hover:border-zinc-800 transition-all"
              >
                <div className="text-left">
                  <div className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                    {u.name}
                  </div>
                  <div className="text-[10px] text-zinc-500">{u.role}</div>
                </div>
                <div className="text-[10px] font-mono text-zinc-600 group-hover:text-zinc-400 transition-colors">
                  {u.email}
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
