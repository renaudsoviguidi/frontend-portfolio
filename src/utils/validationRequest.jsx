import React from "react";

// Vérifie si le champ est rempli
export const required = (value) => {
  if (!value) {
    return <span className="text-red-500 text-sm">Ce champ est obligatoire</span>;
  }
  return null;
};

// Vérifie le format d'un email
export const email = (value) => {
  if (value && !/^\S+@\S+\.\S+$/.test(value)) {
    return <span className="text-red-500 text-sm">Email invalide</span>;
  }
  return null;
};

// Vérifie la longueur minimale
export const minLength = (len) => (value) => {
  if (value && value.length < len) {
    return (
      <span className="text-red-500 text-sm">
        Doit contenir au moins {len} caractères
      </span>
    );
  }
  return null;
};

// Vérifie la longueur maximale
export const maxLength = (len) => (value) => {
  if (value && value.length > len) {
    return (
      <span className="text-red-500 text-sm">
        Doit contenir au maximum {len} caractères
      </span>
    );
  }
  return null;
};
