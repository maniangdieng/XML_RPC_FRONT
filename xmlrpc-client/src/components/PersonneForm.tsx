"use client";
import { useState, useEffect } from "react";
import { Personne, PersonneFormData } from "@/lib/types";
import { X, Save, UserPlus } from "lucide-react";

interface Props {
  initial?: Personne | null;
  onSubmit: (data: PersonneFormData) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

const empty: PersonneFormData = {
  id: "",
  nom: "",
  prenom: "",
  dateNaissance: "",
  adresse: "",
  telephone: "",
};

export default function PersonneForm({ initial, onSubmit, onCancel, loading }: Props) {
  const [form, setForm] = useState<PersonneFormData>(empty);
  const isEdit = !!initial;

  useEffect(() => {
    if (initial) {
      setForm({ ...initial, id: String(initial.id) });
    } else {
      setForm(empty);
    }
  }, [initial]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  const fields: { name: keyof PersonneFormData; label: string; placeholder: string }[] = [
    { name: "id", label: "ID", placeholder: "1" },
    { name: "nom", label: "Nom", placeholder: "Dupont" },
    { name: "prenom", label: "Prénom", placeholder: "Jean" },
    { name: "dateNaissance", label: "Date de naissance", placeholder: "01/01/1990" },
    { name: "adresse", label: "Adresse", placeholder: "Dakar, Sénégal" },
    { name: "telephone", label: "Téléphone", placeholder: "771234567" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(10,10,15,0.85)", backdropFilter: "blur(8px)" }}>
      <div
        className="w-full max-w-lg animate-fadeInUp"
        style={{
          background: "var(--ink-800)",
          border: "1px solid rgba(251,191,36,0.2)",
          borderRadius: "16px",
          boxShadow: "0 0 80px rgba(251,191,36,0.05), 0 40px 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div style={{ background: "rgba(251,191,36,0.1)", borderRadius: "8px", padding: "8px" }}>
              {isEdit ? <Save size={18} color="#FBBF24" /> : <UserPlus size={18} color="#FBBF24" />}
            </div>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "#E2E8F0" }}>
                {isEdit ? "Modifier la personne" : "Nouvelle personne"}
              </h2>
              <p style={{ fontSize: "0.75rem", color: "var(--slate)", marginTop: "2px" }}>
                {isEdit ? `Modification de l'ID #${initial?.id}` : "Remplissez tous les champs"}
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            style={{ background: "rgba(255,255,255,0.05)", border: "none", borderRadius: "8px", padding: "8px", cursor: "pointer", color: "var(--slate)", transition: "all 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#E2E8F0")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--slate)")}
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {fields.map((f) => (
              <div key={f.name} className={f.name === "adresse" ? "col-span-2" : ""}>
                <label style={{ display: "block", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--slate)", marginBottom: "6px", fontFamily: "'DM Sans', sans-serif" }}>
                  {f.label}
                </label>
                <input
                  name={f.name}
                  value={form[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  disabled={isEdit && f.name === "id"}
                  required
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    background: "var(--ink-900)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "8px",
                    color: "#E2E8F0",
                    fontSize: "0.875rem",
                    fontFamily: "'DM Sans', sans-serif",
                    outline: "none",
                    transition: "border-color 0.2s",
                    opacity: isEdit && f.name === "id" ? 0.5 : 1,
                  }}
                  onFocus={e => (e.currentTarget.style.borderColor = "rgba(251,191,36,0.5)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                />
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              style={{
                flex: 1,
                padding: "11px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px",
                color: "var(--slate)",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{
                flex: 2,
                padding: "11px",
                background: loading ? "rgba(251,191,36,0.3)" : "#FBBF24",
                border: "none",
                borderRadius: "8px",
                color: loading ? "rgba(10,10,15,0.5)" : "#0A0A0F",
                cursor: loading ? "not-allowed" : "pointer",
                fontSize: "0.875rem",
                fontWeight: 600,
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              {loading ? (
                <>
                  <span style={{ width: "14px", height: "14px", border: "2px solid rgba(10,10,15,0.3)", borderTopColor: "#0A0A0F", borderRadius: "50%", display: "inline-block", animation: "spin 0.6s linear infinite" }} />
                  Traitement...
                </>
              ) : isEdit ? "Enregistrer" : "Ajouter"}
            </button>
          </div>
        </form>

        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}
