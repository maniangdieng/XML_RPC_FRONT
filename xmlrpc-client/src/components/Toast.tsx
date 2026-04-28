"use client";
import { useEffect, useState } from "react";
import { CheckCircle, XCircle, X } from "lucide-react";

export interface ToastData {
  id: string;
  type: "success" | "error";
  message: string;
}

interface Props {
  toasts: ToastData[];
  onRemove: (id: string) => void;
}

function Toast({ toast, onRemove }: { toast: ToastData; onRemove: (id: string) => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3500);
    return () => clearTimeout(t);
  }, [toast.id, onRemove]);

  const isSuccess = toast.type === "success";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "14px 16px",
        background: "var(--ink-800)",
        border: `1px solid ${isSuccess ? "rgba(251,191,36,0.3)" : "rgba(239,68,68,0.3)"}`,
        borderRadius: "10px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        minWidth: "300px",
        maxWidth: "420px",
        transform: visible ? "translateX(0)" : "translateX(120%)",
        opacity: visible ? 1 : 0,
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {isSuccess
        ? <CheckCircle size={18} color="#FBBF24" style={{ flexShrink: 0 }} />
        : <XCircle size={18} color="#EF4444" style={{ flexShrink: 0 }} />
      }
      <span style={{ flex: 1, fontSize: "0.875rem", color: "#CBD5E1", fontFamily: "'DM Sans', sans-serif" }}>
        {toast.message}
      </span>
      <button
        onClick={() => onRemove(toast.id)}
        style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate)", padding: "2px", lineHeight: 1 }}
      >
        <X size={14} />
      </button>
    </div>
  );
}

export default function ToastContainer({ toasts, onRemove }: Props) {
  return (
    <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 9999, display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }}>
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  );
}
