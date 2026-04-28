import { Personne, PersonneFormData } from "./types";

const BASE = "/api/personnes";

export async function listerPersonnes(): Promise<Personne[]> {
  const res = await fetch(BASE);
  const json = await res.json();
  if (!json.success) throw new Error(json.error);
  return json.data as Personne[];
}

export async function ajouterPersonne(data: PersonneFormData): Promise<string> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, id: Number(data.id) }),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.error);
  return json.data as string;
}

export async function rechercherPersonne(id: number): Promise<Personne> {
  const res = await fetch(`${BASE}/${id}`);
  const json = await res.json();
  if (!json.success) throw new Error(json.error);
  return json.data as Personne;
}

export async function modifierPersonne(id: number, data: Omit<PersonneFormData, "id">): Promise<string> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.error);
  return json.data as string;
}

export async function supprimerPersonne(id: number): Promise<string> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  const json = await res.json();
  if (!json.success) throw new Error(json.error);
  return json.data as string;
}
