import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { QRCodeDisplay } from "./QRCodeDisplay";
import type { FormData } from "../types";

interface ConfirmationCardProps {
  data: FormData;
  onReset: () => void;
}

export function ConfirmationCard({ data, onReset }: ConfirmationCardProps) {
  // Users see their own full data in QR
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl max-w-md mx-auto"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl text-green-400">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-100">Registration Successful!</h2>
        <p className="text-gray-400 mt-2">Save your QR code below</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-lg flex justify-center mb-8">
        <QRCodeDisplay 
          data={data} 
          size={220} 
          viewerRole="owner" // User acts as owner for their own data
        />
      </div>

      <div className="space-y-3 mb-8 bg-gray-900/50 rounded-xl p-4 border border-gray-700">
        <div className="flex justify-between">
          <span className="text-gray-400">Name:</span>
          <span className="text-gray-200 font-medium">{data.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Email:</span>
          <span className="text-gray-200">{data.email}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Password:</span>
          <span className="text-gray-200 font-mono">{data.password}</span>
        </div>
      </div>

      <Button onClick={onReset} variant="outline" className="w-full border-gray-600 text-gray-300">
        Register Another
      </Button>
    </motion.div>
  );
}