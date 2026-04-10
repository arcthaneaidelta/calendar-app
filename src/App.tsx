import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "./components/LoadingScreen";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Calendar } from "./pages/Calendar";
import { Students } from "./pages/Students";
import { ActivityLog } from "./pages/ActivityLog";
import { Layout } from "./components/Layout";
import { useAuthStore } from "./store/useAuthStore";
import { BookingModal } from "./components/BookingModal";
import { useModalStore } from "./store/useModalStore";

function App() {
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuthStore();
  const [activeTab, setActiveTab] = useState("dashboard");
  const { isBookingOpen, closeBooking } = useModalStore();

  if (loading) {
    return (
      <AnimatePresence>
        <LoadingScreen onFinished={() => setLoading(false)} />
      </AnimatePresence>
    );
  }

  if (!isAuthenticated) {
    return (
      <AnimatePresence mode="wait">
        <Login />
      </AnimatePresence>
    );
  }

  return (
    <>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" && <Dashboard key="dashboard" />}
          {activeTab === "calendar" && <Calendar key="calendar" />}
          {activeTab === "students" && <Students key="students" />}
          {activeTab === "activity" && <ActivityLog key="activity" />}
          {activeTab === "settings" && (
            <div key="settings" className="flex flex-col items-center justify-center h-[60vh] text-zinc-500">
               <div className="p-4 bg-zinc-900 rounded-full mb-4">
                 <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
               </div>
               <p className="text-xl font-medium mb-2">System Settings</p>
               <p className="text-sm">Manage roles, permissions and general configurations.</p>
            </div>
          )}
        </AnimatePresence>
      </Layout>
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
    </>
  );
}

export default App;
