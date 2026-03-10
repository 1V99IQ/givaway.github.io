import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { validateName, validatePhone, validateEmail, validatePassword } from "../utils/validation";
import type { FormData } from "../types";

interface FormSectionProps {
  onSubmit: (data: FormData) => void;
  error?: string | null;
}

export function FormSection({ onSubmit, error }: FormSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string; password?: string }>({});

  const isValid = validateName(name) && validatePhone(phone) && validateEmail(email) && validatePassword(password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      name: validateName(name) ? undefined : "Name is required (min 2 characters)",
      phone: validatePhone(phone) ? undefined : "Phone must be at least 10 digits",
      email: validateEmail(email) ? undefined : "Invalid email address",
      password: validatePassword(password) ? undefined : "Password must be at least 6 characters",
    };

    setErrors(newErrors);

    if (Object.values(newErrors).every((err) => !err)) {
      onSubmit({ name, phone, email, password });
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setPhone(value);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl"
    >
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-100 mb-2">Giveaway Registration</h1>
        <p className="text-gray-400">Enter your details to join the giveaway</p>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
        >
          <p className="text-red-400 text-center font-medium">{error}</p>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-gray-300">Name</Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="bg-gray-900 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500"
            autoFocus
          />
          {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-gray-300">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={handlePhoneChange}
            placeholder="Enter your phone number"
            className="bg-gray-900 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500"
          />
          {errors.phone && <p className="text-red-400 text-sm">{errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-300">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="bg-gray-900 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500"
          />
          {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-gray-300">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="bg-gray-900 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
          {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
        </div>

        <Button
          type="submit"
          disabled={!isValid}
          className={`w-full py-6 text-lg font-semibold transition-all ${
            isValid
              ? "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/30"
              : "bg-gray-700 cursor-not-allowed"
          }`}
        >
          Register Now
        </Button>
      </form>
    </motion.div>
  );
}