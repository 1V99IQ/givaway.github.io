import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserRegistration } from "./components/UserRegistration";
import { ConfirmationCard } from "./components/ConfirmationCard";
import { AdminLogin } from "./components/AdminLogin";
import { AdminPanel } from "./components/AdminPanel";
import { SuspiciousActivity } from "./components/SuspiciousActivity";
import { ReviewPage } from "./components/ReviewPage";
import { ManageAdmins } from "./components/ManageAdmins";
import { initializeSystem, getSession, logout } from "./utils/auth";
import type { FormData, CurrentAdmin, AppView } from "./types";

type Step = "form" | "confirmation";

export default function App() {
  const [view, setView] = useState<AppView>("registration");
  const [step, setStep] = useState<Step>("form");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [currentAdmin, setCurrentAdmin] = useState<CurrentAdmin | null>(null);

  useEffect(() => {
    // Initialize system (Admins, etc.) on app load
    initializeSystem();

    // Check if admin is already logged in
    const session = getSession();
    if (session) {
      setCurrentAdmin(session);
      setView("admin-panel");
    }
  }, []);

  const handleRegisterSuccess = (data: FormData) => {
    setFormData(data);
    setStep("confirmation");
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      password: "",
    });
    setStep("form");
  };

  const handleLoginSuccess = (admin: CurrentAdmin) => {
    setCurrentAdmin(admin);
    setView("admin-panel");
  };

  const handleLogout = () => {
    logout();
    setCurrentAdmin(null);
    setView("registration");
    setStep("form");
  };

  const handleChangeView = (newView: AppView) => {
    setView(newView);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {view === "registration" && (
          <motion.div
            key="registration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-md"
          >
            <AnimatePresence mode="wait">
              {step === "form" ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <UserRegistration
                    onRegisterSuccess={handleRegisterSuccess}
                    onAdminAccess={() => setView("admin-login")}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ConfirmationCard data={formData} onReset={handleReset} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {view === "admin-login" && (
          <AdminLogin
            key="admin-login"
            onLoginSuccess={handleLoginSuccess}
            onBack={() => setView("registration")}
          />
        )}

        {view === "admin-panel" && currentAdmin && (
          <AdminPanel
            key="admin-panel"
            currentAdmin={currentAdmin}
            onChangeView={handleChangeView}
            onLogout={handleLogout}
          />
        )}

        {view === "suspicious-activity" && currentAdmin && (
          <SuspiciousActivity
            key="suspicious-activity"
            currentAdmin={currentAdmin}
            onBack={() => setView("admin-panel")}
          />
        )}

        {view === "review-page" && currentAdmin && (
          <ReviewPage
            key="review-page"
            currentAdmin={currentAdmin}
            onBack={() => setView("admin-panel")}
          />
        )}

        {view === "manage-admins" && currentAdmin && (
          <ManageAdmins
            key="manage-admins"
            currentAdmin={currentAdmin}
            onBack={() => setView("admin-panel")}
          />
        )}
      </AnimatePresence>
    </div>
  );
}