import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, ArrowLeft, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { QRCodeDisplay } from "./QRCodeDisplay";
import { getAllUsers } from "../utils/storage";
import type { CurrentAdmin } from "../types";

interface ReviewPageProps {
  currentAdmin: CurrentAdmin;
  onBack: () => void;
}

export function ReviewPage({ currentAdmin, onBack }: ReviewPageProps) {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setUsers(getAllUsers());
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search)
  );

  const canSeePasswords = currentAdmin.role === "owner";

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full max-w-6xl"
    >
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={onBack} className="text-gray-400 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
            <Eye className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-100">Review Page</h1>
            <p className="text-gray-400 text-sm">View-only access to registered users</p>
          </div>
        </div>

        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-900 border-gray-700 text-gray-100 pl-10"
          />
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-700">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr>
                <th className="text-left p-4 text-gray-300 font-semibold">User</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Contact</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Password</th>
                <th className="text-center p-4 text-gray-300 font-semibold">QR Code</th>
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
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}