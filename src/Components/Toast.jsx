import { useEffect } from "react";

export default function Toast({ show, message, type = "info", onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  const bgColors = {
    success: "bg-teal-500",
    error: "bg-red-500",
    info: "bg-[#00c4cc]",
  };

  return (
    <div className="fixed top-5 right-5 z-50 animate-bounce-short">
      <div
        className={`${bgColors[type] || bgColors.info} text-white px-5 py-3 rounded-md shadow-lg flex items-center gap-3 min-w-[280px] justify-between transition-all`}
      >
        <div className="flex items-center gap-2">
          <span className="font-bold border rounded-full w-5 h-5 flex items-center justify-center text-xs">
            i
          </span>
          <span className="text-sm font-medium">{message}</span>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 text-lg font-bold leading-none outline-none"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
