"use client";
import { useState, useEffect, useCallback } from "react";
import { Personne, PersonneFormData } from "@/lib/types";
import { listerPersonnes, ajouterPersonne, modifierPersonne, supprimerPersonne } from "@/lib/api";
import PersonneForm from "@/components/PersonneForm";
import ToastContainer, { ToastData } from "@/components/Toast";
import ConfirmDialog from "@/components/ConfirmDialog";
import { Users, Plus, Pencil, Trash2, Search, RefreshCw, Server, User } from "lucide-react";

export default function HomePage() {
  const [personnes, setPersonnes] = useState<Personne[]>([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Personne | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [serverStatus, setServerStatus] = useState<"checking" | "ok" | "error">("checking");

  const addToast = (type: "success" | "error", message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, message }]);
  };

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listerPersonnes();
      setPersonnes(data);
      setServerStatus("ok");
    } catch {
      setServerStatus("error");
      addToast("error", "Impossible de joindre le serveur XML-RPC. Vérifiez qu'il tourne sur le port 8080.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const filtered = personnes.filter((p) =>
    `${p.nom} ${p.prenom} ${p.adresse} ${p.telephone}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async (data: PersonneFormData) => {
    setFormLoading(true);
    try {
      if (editTarget) {
        const msg = await modifierPersonne(editTarget.id, data);
        addToast("success", msg || "Personne modifiée avec succès");
      } else {
        const msg = await ajouterPersonne(data);
        addToast("success", msg || "Personne ajoutée avec succès");
      }
      setShowForm(false);
      setEditTarget(null);
      await fetchAll();
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const msg = await supprimerPersonne(id);
      addToast("success", msg || "Personne supprimée");
      setConfirmId(null);
      await fetchAll();
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Erreur lors de la suppression");
    }
  };

  const openEdit = (p: Personne) => {
    setEditTarget(p);
    setShowForm(true);
  };

  const openAdd = () => {
    setEditTarget(null);
    setShowForm(true);
  };

  return (
    <main style={{ minHeight: "100vh", padding: "0", background: "var(--ink-950)" }}>
      {/* Header */}
      <header style={{
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "20px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(17,17,24,0.8)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ background: "rgba(251,191,36,0.12)", borderRadius: "10px", padding: "10px", border: "1px solid rgba(251,191,36,0.2)" }}>
            <Users size={20} color="#FBBF24" />
          </div>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "#E2E8F0", lineHeight: 1.2 }}>
              Gestion des Personnes
            </h1>
            <p style={{ fontSize: "0.7rem", color: "var(--slate)", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "2px" }}>
              Client XML-RPC — Java Backend
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Server status badge */}
          <div style={{
            display: "flex", alignItems: "center", gap: "7px",
            padding: "6px 12px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px",
            fontSize: "0.75rem",
            color: serverStatus === "ok" ? "#4ADE80" : serverStatus === "error" ? "#EF4444" : "var(--slate)",
            fontFamily: "'DM Sans', sans-serif",
          }}>
            <Server size={12} />
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: serverStatus === "ok" ? "#4ADE80" : serverStatus === "error" ? "#EF4444" : "var(--slate)",
              display: "inline-block",
            }} />
            {serverStatus === "ok" ? "Serveur connecté" : serverStatus === "error" ? "Serveur hors ligne" : "Vérification..."}
          </div>

          <button
            onClick={fetchAll}
            disabled={loading}
            style={{
              padding: "8px 16px", background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px",
              color: "var(--slate)", cursor: "pointer", fontSize: "0.8rem",
              display: "flex", alignItems: "center", gap: "6px",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
            }}
          >
            <RefreshCw size={14} style={{ animation: loading ? "spin 0.8s linear infinite" : "none" }} />
            Actualiser
          </button>

          <button
            onClick={openAdd}
            style={{
              padding: "8px 18px", background: "#FBBF24",
              border: "none", borderRadius: "8px",
              color: "#0A0A0F", cursor: "pointer", fontSize: "0.85rem",
              fontWeight: 600, display: "flex", alignItems: "center", gap: "7px",
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 0 20px rgba(251,191,36,0.2)",
              transition: "all 0.2s",
            }}
          >
            <Plus size={15} />
            Ajouter
          </button>
        </div>
      </header>

      {/* Content */}
      <div style={{ padding: "32px 40px", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Stats row */}
        <div style={{ display: "flex", gap: "16px", marginBottom: "32px" }}>
          {[
            { label: "Total", value: personnes.length, icon: <Users size={16} color="#FBBF24" /> },
            { label: "Résultats filtrés", value: filtered.length, icon: <Search size={16} color="#FBBF24" /> },
          ].map((s) => (
            <div key={s.label} style={{
              background: "var(--ink-800)", border: "1px solid rgba(255,255,255,0.05)",
              borderRadius: "12px", padding: "18px 24px",
              display: "flex", alignItems: "center", gap: "14px",
            }}>
              <div style={{ background: "rgba(251,191,36,0.08)", borderRadius: "8px", padding: "8px" }}>
                {s.icon}
              </div>
              <div>
                <div style={{ fontSize: "1.6rem", fontFamily: "'Playfair Display', serif", color: "#E2E8F0", lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--slate)", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: "24px" }}>
          <Search size={15} color="var(--slate)" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par nom, prénom, adresse, téléphone..."
            style={{
              width: "100%", padding: "12px 14px 12px 40px",
              background: "var(--ink-800)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "10px", color: "#E2E8F0", fontSize: "0.875rem",
              fontFamily: "'DM Sans', sans-serif", outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={e => (e.currentTarget.style.borderColor = "rgba(251,191,36,0.4)")}
            onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}
          />
        </div>

        {/* Table */}
        <div style={{
          background: "var(--ink-800)", border: "1px solid rgba(255,255,255,0.05)",
          borderRadius: "14px", overflow: "hidden",
        }}>
          {/* Table header */}
          <div style={{
            display: "grid", gridTemplateColumns: "60px 1fr 1fr 1fr 1fr 1fr 120px",
            padding: "12px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            background: "rgba(255,255,255,0.02)",
          }}>
            {["ID", "Nom", "Prénom", "Date Naissance", "Adresse", "Téléphone", "Actions"].map((h) => (
              <div key={h} style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--slate)", fontFamily: "'DM Sans', sans-serif" }}>
                {h}
              </div>
            ))}
          </div>

          {/* Rows */}
          {loading ? (
            <div style={{ padding: "40px 20px" }}>
              {[...Array(4)].map((_, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "60px 1fr 1fr 1fr 1fr 1fr 120px", gap: "12px", marginBottom: "16px" }}>
                  {[...Array(7)].map((_, j) => (
                    <div key={j} className="skeleton" style={{ height: "20px" }} />
                  ))}
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: "80px 20px", textAlign: "center" }}>
              <div style={{ background: "rgba(251,191,36,0.06)", borderRadius: "50%", width: "64px", height: "64px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <User size={28} color="rgba(251,191,36,0.4)" />
              </div>
              <p style={{ color: "var(--slate)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem" }}>
                {searchQuery ? "Aucun résultat pour cette recherche" : "Aucune personne enregistrée"}
              </p>
              {!searchQuery && (
                <button onClick={openAdd} style={{ marginTop: "16px", color: "#FBBF24", background: "none", border: "none", cursor: "pointer", fontSize: "0.85rem", fontFamily: "'DM Sans', sans-serif", textDecoration: "underline" }}>
                  Ajouter la première personne
                </button>
              )}
            </div>
          ) : (
            filtered.map((p, i) => (
              <div
                key={p.id}
                className="animate-fadeInUp"
                style={{
                  display: "grid", gridTemplateColumns: "60px 1fr 1fr 1fr 1fr 1fr 120px",
                  padding: "16px 20px",
                  borderBottom: i < filtered.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  alignItems: "center",
                  animationDelay: `${i * 50}ms`,
                  transition: "background 0.15s",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: "#FBBF24" }}>
                  #{p.id}
                </span>
                <span style={{ fontSize: "0.875rem", color: "#E2E8F0", fontWeight: 500 }}>{p.nom}</span>
                <span style={{ fontSize: "0.875rem", color: "#CBD5E1" }}>{p.prenom}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--slate)", fontFamily: "'JetBrains Mono', monospace" }}>{p.dateNaissance}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--slate)" }}>{p.adresse}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--slate)", fontFamily: "'JetBrains Mono', monospace" }}>{p.telephone}</span>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    onClick={() => openEdit(p)}
                    title="Modifier"
                    style={{
                      padding: "6px 8px", background: "rgba(251,191,36,0.08)",
                      border: "1px solid rgba(251,191,36,0.15)", borderRadius: "6px",
                      cursor: "pointer", color: "#FBBF24", transition: "all 0.2s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(251,191,36,0.18)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(251,191,36,0.08)"; }}
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    onClick={() => setConfirmId(p.id)}
                    title="Supprimer"
                    style={{
                      padding: "6px 8px", background: "rgba(239,68,68,0.08)",
                      border: "1px solid rgba(239,68,68,0.15)", borderRadius: "6px",
                      cursor: "pointer", color: "#EF4444", transition: "all 0.2s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.18)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(239,68,68,0.08)"; }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div style={{ marginTop: "24px", textAlign: "center", fontSize: "0.7rem", color: "rgba(148,163,184,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
          Université Assane Seck de Ziguinchor — M1 Informatique — TP3 XML-RPC
        </div>
      </div>

      {/* Modals */}
      {showForm && (
        <PersonneForm
          initial={editTarget}
          onSubmit={handleSubmit}
          onCancel={() => { setShowForm(false); setEditTarget(null); }}
          loading={formLoading}
        />
      )}

      {confirmId !== null && (
        <ConfirmDialog
          message={`Voulez-vous vraiment supprimer la personne #${confirmId} ? Cette action est irréversible.`}
          onConfirm={() => handleDelete(confirmId)}
          onCancel={() => setConfirmId(null)}
        />
      )}

      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </main>
  );
}
