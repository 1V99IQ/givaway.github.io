import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle, Eye, EyeOff } from "lucide-react";
import { Button } from "../components/ui/button";
import { QRCodeDisplay } from "./QRCodeDisplay";
import { getSuspiciousActivity } from "../utils/storage";
import type { CurrentAdmin } from "../types";

interface SuspiciousActivityProps {
  currentAdmin: CurrentAdmin;
  onBack: () => void;
}

export function SuspiciousActivity({ currentAdmin, onBack }: SuspiciousActivityProps) {
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    setActivities(getSuspiciousActivity());
  }, []);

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
          <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-100">Suspicious Activity</h1>
            <p className="text-gray-400 text-sm">Log of deleted user accounts</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-700">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr>
                <th className="text-left p-4 text-gray-300 font-semibold">Deleted User</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Contact</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Password</th>
                <th className="text-center p-4 text-gray-300 font-semibold">QR Code</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Deletion Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {activities.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">No suspicious activity recorded.</td>
                </tr>
              ) : (
                activities.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-700/30">
                    <td className="p-4">
                      <p className="font-medium text-gray-100">{record.user.name}</p>
                      <p className="text-xs text-gray-500">ID: {record.user.id}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-gray-300">{record.user.email}</p>
                      <p className="text-gray-400 text-sm">{record.user.phone}</p>
                    </td>
                    <td className="p-4">
                      {canSeePasswords ? (
                        <code className="bg-gray-900 px-2 py-1 rounded text-indigo-300 text-sm">{record.user.password}</code>
                      ) : (
                        <span className="text-gray-600 font-mono">••••••••</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <div className="inline-block bg-white p-2 rounded shadow">
                        <QRCodeDisplay data={record.user} size={50} viewerRole={currentAdmin.role} />
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-red-400 text-sm font-medium">{record.reason}</p>
                      <p className="text-gray-500 text-xs mt-1">
                        By {record.deletedBy} • {new Date(record.deletedAt).toLocaleString()}
                      </p>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}