import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Trash2, Shield, Key, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { getAllAdmins, createAdmin, deleteAdmin } from "../utils/auth";
import type { CurrentAdmin, Role } from "../types";

interface ManageAdminsProps {
  currentAdmin: CurrentAdmin;
  onBack: () => void;
}

export function ManageAdmins({ currentAdmin, onBack }: ManageAdminsProps) {
  const [admins, setAdmins] = useState<any[]>([]);
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState<Role>("admin");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = () => {
    setAdmins(getAllAdmins());
  };

  const handleCreateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newUsername.length < 3) {
      setError("Username must be at least 3 characters");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      createAdmin(newUsername, newPassword, newRole);
      setSuccess(`Admin "${newUsername}" created successfully!`);
      setNewUsername("");
      setNewPassword("");
      loadAdmins();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to create admin");
    }
  };

  const handleDeleteAdmin = (id: string, username: string) => {
    if (confirm(`Are you sure you want to delete admin "${username}"?`)) {
      if (id === "owner_001") {
        setError("Cannot delete the Owner account.");
        return;
      }
      deleteAdmin(id);
      loadAdmins();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full max-w-4xl"
    >
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={onBack} className="text-gray-400 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-100">Manage Admins</h1>
            <p className="text-gray-400 text-sm">Create and manage admin accounts</p>
          </div>
        </div>

        {/* Create Admin Form */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-indigo-400" />
            Create New Admin
          </h3>
          
          <form onSubmit={handleCreateAdmin} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-gray-300">Username</Label>
                <Input
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="Enter username"
                  className="bg-gray-800 border-gray-700 text-gray-100"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Password</Label>
                <Input
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter password"
                  className="bg-gray-800 border-gray-700 text-gray-100"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Role</Label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as Role)}
                  className="w-full h-10 px-3 rounded-md bg-gray-800 border border-gray-700 text-gray-100 focus:border-indigo-500 outline-none"
                >
                  <option value="admin">Administrator</option>
                  <option value="reviewer">Reviewer</option>
                </select>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </motion.div>
              )}
              {success && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-400 text-sm">
                  {success}
                </motion.div>
              )}
            </AnimatePresence>

            <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
              Create Admin
            </Button>
          </form>
        </div>

        {/* Admins List */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-gray-200">Existing Admins</h3>
          </div>
          <div className="divide-y divide-gray-700">
            {admins.map((admin) => (
              <div
                key={admin.id}
                className="p-4 flex items-center justify-between hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      admin.role === "owner"
                        ? "bg-amber-500/20"
                        : admin.role === "admin"
                        ? "bg-indigo-500/20"
                        : "bg-blue-500/20"
                    }`}
                  >
                    {admin.role === "owner" ? (
                      <Shield className="w-5 h-5 text-amber-400" />
                    ) : (
                      <Key className="w-5 h-5 text-indigo-400" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-200">{admin.username}</p>
                    <p className="text-sm text-gray-400 capitalize">{admin.role}</p>
                  </div>
                </div>
                
                {admin.id !== "owner_001" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteAdmin(admin.id, admin.username)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
                
                {admin.id === "owner_001" && (
                  <span className="text-xs text-gray-500 italic">Immutable</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}