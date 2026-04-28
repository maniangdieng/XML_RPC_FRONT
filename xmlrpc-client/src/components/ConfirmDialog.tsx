"use client";
import { AlertTriangle } from "lucide-react";

interface Props {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ message, onConfirm, onCancel }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(10,10,15,0.85)", backdropFilter: "blur(8px)" }}>
      <div
        className="animate-fadeInUp"
        style={{
          background: "var(--ink-800)",
          border: "1px solid rgba(239,68,68,0.2)",
          borderRadius: "16px",
          padding: "32px",
          maxWidth: "380px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ background: "rgba(239,68,68,0.1)", borderRadius: "50%", width: "52px", height: "52px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <AlertTriangle size={24} color="#EF4444" />
        </div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "#E2E8F0", marginBottom: "8px" }}>
          Confirmer la suppression
        </h3>
        <p style={{ fontSize: "0.875rem", color: "var(--slate)", marginBottom: "24px", lineHeight: 1.6 }}>
          {message}
        </p>
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={onCancel}
            style={{ flex: 1, padding: "10px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", color: "var(--slate)", cursor: "pointer", fontSize: "0.875rem", fontFamily: "'DM Sans', sans-serif" }}
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            style={{ flex: 1, padding: "10px", background: "#EF4444", border: "none", borderRadius: "8px", color: "#fff", cursor: "pointer", fontSize: "0.875rem", fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
