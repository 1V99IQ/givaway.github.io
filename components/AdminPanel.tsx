import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Trash2, Shield, UserCheck, AlertTriangle, LogOut, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { QRCodeDisplay } from "./QRCodeDisplay";
import { getAllUsers, deleteUser } from "../utils/storage";
import { getAllAdmins, createAdmin, deleteAdmin, logout } from "../utils/auth";
import type { CurrentAdmin, User, Role } from "../types";

interface AdminPanelProps {
  currentAdmin: CurrentAdmin;
  onChangeView: (view: string) => void;
  onLogout: () => void;
}

export function AdminPanel({ currentAdmin, onChangeView, onLogout }: AdminPanelProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; userId?: string; reason: string }>({
    open: false,
    reason: "",
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => setUsers(getAllUsers());

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search)
  );

  const handleDeleteClick = (userId: string) => {
    if (currentAdmin.role !== "admin" && currentAdmin.role !== "owner") return;
    setDeleteModal({ open: true, userId, reason: "" });
  };

  const confirmDelete = () => {
    if (deleteModal.userId) {
      deleteUser(deleteModal.userId, deleteModal.reason, currentAdmin.username);
      setDeleteModal({ open: false, reason: "" });
      loadUsers();
    }
  };

  const canDelete = currentAdmin.role === "admin" || currentAdmin.role === "owner";
  const canSeePasswords = currentAdmin.role === "owner";

  return (
    <div className="w-full max-w-6xl">
      {/* Header */}
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 mb-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-100 flex items-center gap-2">
            <Shield className="w-6 h-6 text-indigo-400" />
            Admin Panel
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Logged in as <span className="text-indigo-300 font-semibold">{currentAdmin.username}</span> ({currentAdmin.role})
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => onChangeView("suspicious-activity")} variant="outline" className="border-amber-500/30 text-amber-400 hover:bg-amber-500/10">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Suspicious Activity
          </Button>
          <Button onClick={() => onChangeView("review-page")} variant="outline" className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10">
            <UserCheck className="w-4 h-4 mr-2" />
            Review Page
          </Button>
          {currentAdmin.role === "owner" && (
             <Button onClick={() => onChangeView("manage-admins")} variant="outline" className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10">
              Manage Admins
            </Button>
          )}
          <Button onClick={onLogout} variant="ghost" className="text-red-400 hover:bg-red-500/10">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Total Users</p>
          <p className="text-3xl font-bold text-gray-100">{users.length}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Your Role</p>
          <p className="text-xl font-bold text-indigo-400 capitalize">{currentAdmin.role}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Permissions</p>
          <p className="text-sm text-gray-300 mt-1">
            {canDelete ? "Delete Users" : "View Only"}
            {canSeePasswords && " + View Passwords"}
          </p>
        </div>
      </div>

      {/* User Table */}
      <div className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-gray-700 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-900 border-gray-700 text-gray-100 pl-10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr>
                <th className="text-left p-4 text-gray-300 font-semibold">User</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Contact</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Password</th>
                <th className="text-center p-4 text-gray-300 font-semibold">QR Code</th>
                <th className="text-center p-4 text-gray-300 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-700/30">
                  <td className="p-4">
                    <p className="font-medium text-gray-100">{user.name}</p>
                    <p className="text-xs text-gray-500">{new Date(user.timestamp).toLocaleDateString()}</p>
                  </td>
                  <td className="p-4">
                    <p className="text-gray-300">{user.email}</p>
                    <p className="text-gray-400 text-sm">{user.phone}</p>
                  </td>
                  <td className="p-4">
                    {canSeePasswords ? (
                      <code className="bg-gray-900 px-2 py-1 rounded text-indigo-300 text-sm">{user.password}</code>
                    ) : (
                      <span className="text-gray-600 font-mono">••••••••</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-block bg-white p-2 rounded shadow">
                      <QRCodeDisplay data={user} size={50} viewerRole={currentAdmin.role} />
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    {canDelete && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteClick(user.id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-800 border border-gray-700 rounded-2xl p-6 w-full max-w-md shadow-2xl"
          >
            <h3 className="text-xl font-bold text-gray-100 mb-4">Delete User</h3>
            <p className="text-gray-400 mb-4">Please provide a reason for deleting this user. This will be logged in Suspicious Activity.</p>
            <Input
              placeholder="Reason for deletion..."
              value={deleteModal.reason}
              onChange={(e) => setDeleteModal({ ...deleteModal, reason: e.target.value })}
              className="mb-4 bg-gray-900 border-gray-700 text-gray-100"
            />
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setDeleteModal({ open: false, reason: "" })}>Cancel</Button>
              <Button onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">Confirm Delete</Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}