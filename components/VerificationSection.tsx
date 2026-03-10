import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { generateOTP, validateOTP } from "../utils/otp";
import { ArrowLeft, Mail, Phone, ShieldCheck, Clock } from "lucide-react";
import type { FormData, VerificationMethod } from "../types";

interface VerificationSectionProps {
  formData: FormData;
  method: VerificationMethod;
  onMethodChange: (method: VerificationMethod) => void;
  onSuccess: () => void;
  onBack: () => void;
}

export function VerificationSection({ 
  formData, 
  method, 
  onMethodChange, 
  onSuccess, 
  onBack 
}: VerificationSectionProps) {
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    // Generate OTP when component mounts or method changes
    const code = generateOTP();
    setGeneratedOtp(code);
    setIsSent(true);
    setTimeLeft(60);
    setCanResend(false);
    setOtp("");
    setError(null);
  }, [method]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSent && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSent, timeLeft]);

  const handleSendOTP = () => {
    const code = generateOTP();
    setGeneratedOtp(code);
    setTimeLeft(60);
    setCanResend(false);
    setOtp("");
    setError(null);
  };

  const handleVerify = () => {
    if (otp.length !== 6) {
      setError("Please enter a 6-digit code");
      return;
    }

    if (validateOTP(otp, generatedOtp)) {
      onSuccess();
    } else {
      setError("Invalid verification code");
    }
  };

  const contactInfo = method === "email" ? formData.email : formData.phone;
  const maskedContact = method === "email" 
    ? contactInfo.replace(/(.{2})(.*)(@.*)/, "$1***$3")
    : contactInfo.replace(/(\d{3})(\d{3})(\d{4})/, "($1) ***-$3");

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl"
    >
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6 text-gray-400 hover:text-gray-200"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-16 h-16 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <ShieldCheck className="w-8 h-8 text-indigo-400" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-100 mb-2">Verify Your Identity</h2>
        <p className="text-gray-400">We'll send a code to verify your {method}</p>
      </div>

      <div className="mb-6">
        <Label className="text-gray-300 mb-3 block">Choose verification method</Label>
        <RadioGroup value={method} onValueChange={(v) => onMethodChange(v as VerificationMethod)}>
          <div className="flex items-center space-x-2 p-3 bg-gray-900 rounded-lg border border-gray-700 mb-2">
            <RadioGroupItem value="email" id="email" />
            <Label htmlFor="email" className="flex items-center cursor-pointer flex-1">
              <Mail className="w-4 h-4 mr-2 text-gray-400" />
              <span className="text-gray-200">Email</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-3 bg-gray-900 rounded-lg border border-gray-700">
            <RadioGroupItem value="phone" id="phone" />
            <Label htmlFor="phone" className="flex items-center cursor-pointer flex-1">
              <Phone className="w-4 h-4 mr-2 text-gray-400" />
              <span className="text-gray-200">Phone</span>
            </Label>
          </div>
        </RadioGroup>
      </div>

      <AnimatePresence mode="wait">
        {isSent && (
          <motion.div
            key="otp-section"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-4">
              <div className="flex items-center justify-center gap-2 text-indigo-300 mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">
                  Code expires in {timeLeft}s
                </span>
              </div>
              <p className="text-center text-gray-300 text-sm">
                Demo OTP: <span className="font-mono font-bold text-indigo-400 text-lg">{generatedOtp}</span>
              </p>
              <p className="text-center text-gray-500 text-xs mt-1">
                Sent to: {maskedContact}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="otp" className="text-gray-300">Enter Verification Code</Label>
              <Input
                id="otp"
                type="text"
                value={otp}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "").slice(0, 6);
                  setOtp(value);
                  setError(null);
                }}
                placeholder="123456"
                maxLength={6}
                className="bg-gray-900 border-gray-700 text-gray-100 placeholder:text-gray-500 focus:border-indigo-500 focus:ring-indigo-500 text-center text-2xl tracking-widest font-mono"
              />
              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-400 text-sm text-center"
                >
                  {error}
                </motion.p>
              )}
            </div>

            <Button
              onClick={handleVerify}
              disabled={otp.length !== 6}
              className={`w-full py-6 text-lg font-semibold transition-all ${
                otp.length === 6
                  ? "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/25"
                  : "bg-gray-700 cursor-not-allowed"
              }`}
            >
              Verify & Complete Registration
            </Button>

            {canResend && (
              <Button
                onClick={handleSendOTP}
                variant="ghost"
                className="w-full text-indigo-300 hover:text-indigo-200 hover:bg-indigo-500/10"
              >
                Resend Code
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}