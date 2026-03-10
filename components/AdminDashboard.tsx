import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, LogOut, Users, Shield, ArrowLeft, Settings } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { QRCodeDisplay } from "./QRCodeDisplay";
import { AdminManager } from "./AdminManager";
import { loadUsers } from "../utils/storage";
import { clearAdminSession } from "../utils/auth";
import type { StoredUser, CurrentAdmin } from "../types";

interface AdminDashboardProps {
  currentAdmin: CurrentAdmin;
  onLogout: () => void;
  onBack: () => void;
}

type Tab = "users" | "admins";

export function AdminDashboard({
  currentAdmin,
  onLogout,
  onBack,
}: AdminDashboardProps) {
  const [users, setUsers] = useState<StoredUser[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("users");

  useEffect(() => {
    setUsers(loadUsers());
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery)
  );

  const handleLogout = () => {
    clearAdminSession();
    onLogout();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-6xl"
    >
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-3xl font-bold text-gray-100">Admin Panel</h1>
              {currentAdmin.role === "owner" && (
                <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs font-medium rounded-full flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  Owner
                </span>
              )}
            </div>
            <div className="flex items-center gap-4 text-gray-400 text-sm">
              <span>Logged in as: <strong className="text-gray-200">{currentAdmin.username}</strong></span>
              <span>•</span>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Total Users: {users.length}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={onBack}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-red-500/50 text-red-400 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-700 pb-4">
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
              activeTab === "users"
                ? "bg-indigo-600 text-white"
                : "text-gray-400 hover:text-gray-200 hover:bg-gray-700"
            }`}
          >
            <Users className="w-4 h-4" />
            Registered Users
          </button>
          
          {currentAdmin.role === "owner" && (
            <button
              onClick={() => setActiveTab("admins")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                activeTab === "admins"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:text-gray-200 hover:bg-gray-700"
              }`}
            >
              <Settings className="w-4 h-4" />
              Admin Management
            </button>
          )}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "users" ? (
            <motion.div
              key="users"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Search by Name, Email, or Phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-gray-900 border-gray-700 text-gray-100 pl-10 focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-gray-700">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-900 border-b border-gray-700">
                      <th className="text-left p-4 text-gray-300 font-semibold">User Details</th>
                      <th className="text-left p-4 text-gray-300 font-semibold">Contact</th>
                      <th className="text-left p-4 text-gray-300 font-semibold">Password</th>
                      <th className="text-center p-4 text-gray-300 font-semibold">QR Code</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-gray-400">
                          No users found matching your search.
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((user) => (
                        <tr
                          key={user.id}
                          className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors"
                        >
                          <td className="p-4">
                            <div className="font-medium text-gray-100">{user.name}</div>
                            <div className="text-sm text-gray-400">
                              Registered: {new Date(user.timestamp).toLocaleDateString()}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="text-gray-300">{user.email}</div>
                            <div className="text-sm text-gray-400">{user.phone}</div>
                          </td>
                          <td className="p-4">
                            <code className="bg-gray-900 px-2 py-1 rounded text-sm text-indigo-300 font-mono">
                              {user.password}
                            </code>
                          </td>
                          <td className="p-4">
                            <div className="flex justify-center">
                              <div className="bg-white p-2 rounded-lg shadow-md">
                                <QRCodeDisplay
                                  data={JSON.stringify({
                                    name: user.name,
                                    email: user.email,
                                    password: user.password,
                                  })}
                                  size={60}
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="admins"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <AdminManager currentRole={currentAdmin.role} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}