import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import LevelSlider from "./LevelSlider";
import PropTypes from "prop-types";
import { MdClose } from "react-icons/md";
import ModalHeaderComponent from "./ModalHeaderComponent";
import ModalFooterComponent from "./ModalFooterComponent";

const AddEditLibelleNiveauModalComponent = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  subTitle,
  libelleKey,
  niveauKey,
}) => {
  /// - Liste des niveaux possibles
  const niveaux = [
    "Notions",
    "Fonctionnel",
    "Maitrise",
    "Expertise",
    "Excellence",
  ];

  /// - Initialisation de react-hook-form pour valider les champs
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      /// si data = initialData et initialData = un tableau envoyer libellé et niveau comme tableau
      /// id et ref sont nuls
      /// sinon on envoie un seul objet pour libelle et niveau pour le mode édition
      data: initialData
        ? Array.isArray(initialData)
          ? initialData.map((item) => ({
              libelle: item[libelleKey],
              niveau: niveaux.indexOf(item[niveauKey]) || 0,
              id: item.id || null,
              ref: item.ref || null,
            }))
          : [
              {
                libelle: initialData[libelleKey],
                niveau: niveaux.indexOf(initialData[niveauKey]) || 0,
                id: initialData.id || null,
                ref: initialData.ref || null,
              },
            ]
        : [{ libelle: "", niveau: 0 }],
    },
  });

  /// - Mise à jour du formulaire si initialData change (édition)
  useEffect(() => {
    if (initialData) {
      setValue(
        "data",
        Array.isArray(initialData)
          ? initialData.map((item) => ({
              libelle: item[libelleKey],
              niveau: niveaux.indexOf(item[niveauKey]) || 0,
              id: item.id || null,
              ref: item.ref || null,
            }))
          : [
              {
                libelle: initialData[libelleKey],
                niveau: niveaux.indexOf(initialData[niveauKey]) || 0,
                id: initialData.id || null,
                ref: initialData.ref || null,
              },
            ]
      );
    } else {
      setValue("data", [{ libelle: "", niveau: 0 }]);
    }
  }, [initialData, libelleKey, niveauKey, setValue]);

  /// - Si le modal est fermé, ne rien afficher
  if (!isOpen) return null;

  /// - Ajouter une nouvelle entrée dynamique
  const addEntry = () => {
    const current = getValues("data");
    setValue("data", [...current, { libelle: "", niveau: 0 }]);
  };

  /// - Supprimer une entrée dynamique
  const removeEntry = (index) => {
    const current = getValues("data");
    setValue(
      "data",
      current.filter((_, i) => i !== index)
    );
  };

  /// - Fonction d'envoi du formulaire
  const onSubmitForm = (formValues) => {
    const formatted = formValues.data.map((item) => ({
      [libelleKey]: item.libelle,
      [niveauKey]: niveaux[item.niveau],
      ...(item.id ? { id: item.id, ref: item.ref } : {}), /// - garder id/ref en édition
    }));

    /// - Si c'est une édition, envoyer le premier élément, sinon envoyer le tableau
    onSubmit(initialData ? formatted[0] : formatted);
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full px-6 py-4 bg-white rounded-lg shadow-lg sm:max-w-lg max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <ModalHeaderComponent
          title={initialData ? `Modifier ${subTitle}` : `Créer ${subTitle}`}
          onClose={onClose}
        />

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmitForm)} className="mt-4 space-y-6">
          <Controller
            name="data"
            control={control}
            render={({ field }) => (
              <>
                {field.value.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 border rounded-md bg-gray-50 relative"
                  >
                    {/* Libellé */}
                    <label className="block text-sm mb-2">
                      <span className="text-gray-700">Libellé {index + 1}</span>
                      <input
                        type="text"
                        {...register(`data.${index}.libelle`, {
                          required: "Le libellé est obligatoire",
                        })}
                        value={item.libelle}
                        onChange={(e) => {
                          const updated = [...field.value];
                          updated[index].libelle = e.target.value;
                          field.onChange(updated);
                        }}
                        className="block w-full mt-1 text-sm dark:border-gray-600 dark:bg-gray-700 focus:border-blue-400 focus:outline-none focus:shadow-outline-blue dark:text-gray-300 dark:focus:shadow-outline-gray form-input rounded-md"
                        placeholder="Entrez un libellé"
                      />
                      {errors.data?.[index]?.libelle && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.data[index].libelle.message}
                        </p>
                      )}
                    </label>

                    {/* Niveau */}
                    <LevelSlider
                      value={item.niveau}
                      onChange={(val) => {
                        const updated = [...field.value];
                        updated[index].niveau = val;
                        field.onChange(updated);
                      }}
                    />

                    {/* Supprimer */}
                    {field.value.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEntry(index)}
                        className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm"
                      >
                        Supprimer
                      </button>
                    )}
                  </div>
                ))}
              </>
            )}
          />

          {/* Ajouter */}
          {!initialData && (
            <button
              type="button"
              onClick={addEntry}
              className="w-full px-4 py-2 text-sm text-blue-600 border border-blue-400 rounded-lg hover:bg-blue-50"
            >
              + Ajouter {subTitle}
            </button>
          )}
          {/* Footer */}
          <ModalFooterComponent onClose={onClose} isEdit={!!initialData} />
        </form>
      </div>
    </div>
  );
};

/// - PropTypes pour valider les props du composant
AddEditLibelleNiveauModalComponent.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialData: PropTypes.any,
  subTitle: PropTypes.string.isRequired,
  libelleKey: PropTypes.string.isRequired,
  niveauKey: PropTypes.string.isRequired,
};

export default AddEditLibelleNiveauModalComponent;
