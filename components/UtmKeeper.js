"use client";
import { useEffect } from "react";

// Garde utm_source / utm_campaign de la page d'arrivée pour le formulaire (lu par ContactForm),
// même si le visiteur arrive sur l'accueil puis va sur /contact. Sert à savoir quelles demandes
// viennent de la fiche Google (lien du site avec ?utm_source=google&utm_campaign=fiche-google).
// Seulement ces deux libellés de campagne, rien qui identifie le visiteur.
export default function UtmKeeper() {
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      for (const k of ["utm_source", "utm_campaign"]) {
        const v = q.get(k);
        if (v) sessionStorage.setItem("ac_" + k, v.slice(0, 80));
      }
    } catch (e) {}
  }, []);
  return null;
}
