import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, Info, X, AlertCircle } from "lucide-react";

interface NotificationToastProps {
  message: string;
  type: "success" | "info" | "error";
  onClose: () => void;
}

export default function NotificationToast({
  message,
  type,
  onClose,
}: NotificationToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const config = {
    success: {
      bg: "bg-emerald-900/95 border-emerald-500/30 text-emerald-100",
      icon: <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />,
      title: "Success",
    },
    info: {
      bg: "bg-blue-950/95 border-blue-500/30 text-blue-100",
      icon: <Info className="w-5 h-5 text-blue-400 shrink-0" />,
      title: "Notification",
    },
    error: {
      bg: "bg-rose-950/95 border-rose-500/30 text-rose-100",
      icon: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
      title: "Error",
    },
  }[type];

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        className={`flex items-start gap-3 p-4 rounded-2xl border backdrop-blur-md shadow-2xl ${config.bg}`}
      >
        {config.icon}
        <div className="flex-1">
          <p className="text-sm font-semibold font-display tracking-tight text-white mb-0.5">
            {config.title}
          </p>
          <p className="text-xs text-slate-300 mr-2 leading-relaxed font-sans">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white transition-colors p-0.5 rounded-lg hover:bg-white/10"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
