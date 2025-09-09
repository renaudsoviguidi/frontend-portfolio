import React from "react";
import ModalHeaderComponent from "./ModalHeaderComponent";

const DetailModalInfosComponent = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  const getInitials = () => {
    const nom = data.nomInformation?.charAt(0).toUpperCase() || "";
    const prenom = data.prenomsInformation?.charAt(0).toUpperCase() || "";
    return nom + prenom;
  };
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full bg-white rounded-lg shadow-lg sm:max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b">
          <ModalHeaderComponent
            title={"Détails Information"}
            onClose={onClose}
          />
        </div>

        {/* Avatar */}
        <div className="flex justify-center mt-4">
          {data.pathProfilInformation ? (
            <img
              src={`http://localhost:8086/${data.pathProfilInformation}`}
              alt="Avatar"
              className="w-24 h-24 rounded-full object-cover shadow-md"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
              {getInitials()}
            </div>
          )}
        </div>

        {/* Contenu */}
        <div className="px-6 py-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Titre</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.titreInformation}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Nom</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.nomInformation}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Prénom(s)</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.prenomsInformation}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Email</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.emailInformation}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Téléphone</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.telephoneInformation}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Genre</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.genreInformation}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">
                Date de naissance
              </p>
              <p className="text-sm font-semibold text-gray-800">
                {data.ddnInformation || "—"}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Pays</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.pays?.nompaysPays || "—"}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Ville</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.villeInformation || "—"}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Adresse</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.adresseInformation || "—"}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Code postal</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.codePostalInformation || "—"}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Mobilité</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.mobiliteInformation || "—"}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Permis</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.permisInformation || "—"}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50">
              <p className="text-xs font-medium text-gray-500">Civilité</p>
              <p className="text-sm font-semibold text-gray-800">
                {data.etatscivils?.libelleEtatCivil || "—"}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50 col-span-2">
              <p className="text-xs font-medium text-gray-500">Résumé</p>
              <p className="text-sm text-gray-700">{data.resumeInformation}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            type="button"
            className="px-5 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:border-gray-500"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailModalInfosComponent;
