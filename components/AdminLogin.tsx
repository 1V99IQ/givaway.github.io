import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Code, Eye, EyeOff } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { login, initializeSystem, getAllAdmins } from "../utils/auth";

interface AdminLoginProps {
  onLoginSuccess: (admin: { username: string; role: any }) => void;
  onBack: () => void;
}

export function AdminLogin({ onLoginSuccess, onBack }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showCreds, setShowCreds] = useState(false);
  const [admins, setAdmins] = useState<any[]>([]);

  useEffect(() => {
    initializeSystem();
    setAdmins(getAllAdmins());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const admin = await login(username, password);
      onLoginSuccess(admin);
    } catch (err: any) {
      setError(err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-100">Admin Portal</h1>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label>Username</Label>
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-gray-900 border-gray-700 text-gray-100"
            />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-gray-900 border-gray-700 text-gray-100 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <Button type="submit" className="w-full py-6 bg-indigo-600 hover:bg-indigo-700">
            Login
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-700">
          <button
            onClick={() => setShowCreds(!showCreds)}
            className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-gray-400 text-sm"
          >
            <Code className="w-4 h-4" />
            {showCreds ? "Hide" : "Show"} Credentials
          </button>
          <AnimatePresence>
            {showCreds && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="mt-4 bg-gray-900 rounded-lg p-4 text-xs font-mono space-y-2 overflow-hidden"
              >
                {admins.map((admin) => (
                  <div key={admin.id} className="flex justify-between border-b border-gray-800 pb-1">
                    <span className="text-indigo-300">[{admin.role.toUpperCase()}]</span>
                    <span>{admin.username} / {admin.password}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 text-center">
          <button onClick={onBack} className="text-gray-500 hover:text-gray-400 text-sm">
            ← Back to Registration
          </button>
        </div>
      </div>
    </motion.div>
  );
}