export interface Personne {
  id: number;
  nom: string;
  prenom: string;
  dateNaissance: string;
  adresse: string;
  telephone: string;
}

export type PersonneFormData = Omit<Personne, "id"> & { id: string };
