import { useCallback, useEffect, useState } from "react";
import { ToastContext } from "./toastContext";
import { createPortal } from "react-dom";

export default function ToastProvider({ children }) {
  
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
  }, []);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(closeToast, 3000);
    return () => {
      clearTimeout(timer);
    };
  }, [toast, closeToast]);

  const colors = {
    success: "bg-green-600",
    error: "bg-red-600",
    info: "bg-blue-600",
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast &&
        createPortal(
          <div
            className={`fixed top-4 right-4 flex gap-4 items-center px-5 py-2 rounded-lg ${colors[toast.type]}`}
          >
            <p>{toast.message}</p>
            <button onClick={closeToast}>✕</button>
          </div>,
          document.getElementById("toast-modal"),
        )}
    </ToastContext.Provider>
  );
}
