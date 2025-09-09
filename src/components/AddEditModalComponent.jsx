import React, { useEffect } from "react";
import PropTypes from "prop-types";
import { useForm } from "react-hook-form";
import { FaCheck } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import ModalHeaderComponent from "./ModalHeaderComponent";
import ModalFooterComponent from "./ModalFooterComponent";

const AddEditModalComponent = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  subTitle,
  fields,
  size = "sm", // sm | md | lg | xl
}) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  /// - Watch tous les champs pour gérer les champs conditionnels
  const watchAllFields = watch();

  /// - Pré-remplir les champs en cas de mofification
  useEffect(() => {
    reset(initialData || {});
  }, [initialData, reset]);

  /// - Si isOpen existe pas retourner null
  if (!isOpen) return null;

  /// - Condition pour afficher les champs conditionnels
  const shouldShowField = (field) => {
    if (!field.showIf) return true;
    return field.showIf(watchAllFields);
  };

  /// - Largeurs du modal
  const modalSize = {
    sm: "sm:max-w-lg",
    md: "sm:max-w-xl",
    lg: "sm:max-w-2xl",
    xl: "sm:max-w-4xl",
  }[size];

  /// - Map sûre pour Tailwind (évite les classes dynamiques md:col-span-${n})
  const COL_MD = {
    1: "md:col-span-1",
    2: "md:col-span-2",
    3: "md:col-span-3",
    4: "md:col-span-4",
    5: "md:col-span-5",
    6: "md:col-span-6",
    7: "md:col-span-7",
    8: "md:col-span-8",
    9: "md:col-span-9",
    10: "md:col-span-10",
    11: "md:col-span-11",
    12: "md:col-span-12",
  };
  const COL_LG = {
    1: "lg:col-span-1",
    2: "lg:col-span-2",
    3: "lg:col-span-3",
    4: "lg:col-span-4",
    5: "lg:col-span-5",
    6: "lg:col-span-6",
    7: "lg:col-span-7",
    8: "lg:col-span-8",
    9: "lg:col-span-9",
    10: "lg:col-span-10",
    11: "lg:col-span-11",
    12: "lg:col-span-12",
  };

  const colClasses = (field) => {
    const md = COL_MD[field.col ?? 12] || COL_MD[12];
    const lg = COL_LG[field.colLg ?? field.col ?? 12] || COL_LG[12];
    return `col-span-12 ${md} ${lg}`;
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black bg-opacity-50">
      ${modalSize}
      <div
        className={`w-full px-6 py-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg max-h-[80vh] overflow-y-auto ${modalSize}`}
      >
        {/* Header */}
        <ModalHeaderComponent
          title={initialData ? `Modifier ${subTitle}` : `Créer ${subTitle}`}
          onClose={onClose}
        />

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          <div className="grid grid-cols-12 gap-4">
            {fields.map((field) => {
              if (!shouldShowField(field)) return null;

              switch (field.type) {
                case "textarea":
                  return (
                    <div key={field.name} className={colClasses(field)}>
                      <label className="block text-sm">
                        <span className="text-gray-700">{field.label}</span>
                        <textarea
                          rows={field.rows || 3}
                          className="block w-full mt-1 text-sm dark:text-gray-300 dark:border-gray-600 dark:bg-gray-700 form-textarea focus:border-blue-400 focus:outline-none focus:shadow-outline-blue dark:focus:shadow-outline-gray"
                          {...register(field.name, {
                            required: field.required
                              ? `${field.label} est obligatoire`
                              : false,
                          })}
                          defaultValue={
                            initialData ? initialData[field.name] : ""
                          }
                        />
                      </label>
                      {errors[field.name] && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors[field.name].message}
                        </p>
                      )}
                    </div>
                  );

                case "select":
                  return (
                    <div key={field.name} className={colClasses(field)}>
                      <label className="block text-sm">
                        <span className="text-gray-700">{field.label}</span>
                        <select
                          className="block w-full mt-1 text-sm dark:text-gray-300 dark:border-gray-600 dark:bg-gray-700 form-select focus:border-blue-400 focus:outline-none focus:shadow-outline-blue dark:focus:shadow-outline-gray"
                          {...register(field.name, {
                            required: field.required
                              ? `${field.label} est obligatoire`
                              : false,
                          })}
                          defaultValue={
                            initialData ? initialData[field.name] : ""
                          }
                        >
                          <option value="">-- Sélectionner --</option>
                          {field.options &&
                            field.options.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                        </select>
                      </label>
                      {errors[field.name] && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors[field.name].message}
                        </p>
                      )}
                    </div>
                  );

                case "checkbox":
                  return (
                    <div key={field.name} className="flex items-center mt-2">
                      <input
                        type="checkbox"
                        {...register(field.name)}
                        defaultChecked={
                          initialData ? initialData[field.name] : false
                        }
                        className="form-checkbox"
                      />
                      <span className="ml-2 text-gray-700">{field.label}</span>
                    </div>
                  );

                case "switch":
                  return (
                    <div key={field.name} className={`${colClasses(field)} mt-1 flex`}>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          {...register(field.name)}
                          defaultChecked={
                            initialData ? initialData[field.name] : false
                          }
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 transition-colors"></div>
                        <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transform transition-transform peer-checked:translate-x-5"></div>
                      </label>
                      <span className="ml-3 text-gray-700">{field.label}</span>
                    </div>
                  );

                case "file":
                  return (
                    <div key={field.name} className={colClasses(field)}>
                      <label className="block text-sm">
                        <span className="text-gray-700">{field.label}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="block w-full mt-1 text-sm dark:border-gray-600 dark:bg-gray-700 focus:border-blue-400 focus:outline-none focus:shadow-outline-blue dark:text-gray-300 dark:focus:shadow-outline-gray form-input"
                          {...register(field.name)}
                        />
                      </label>
                    </div>
                  );

                case "radio":
                  return (
                    <div key={field.name} className={colClasses(field)}>
                      <span className="text-gray-700">{field.label}</span>
                      {field.options &&
                        field.options.map((opt) => (
                          <label
                            key={opt.value}
                            className="inline-flex items-center ml-4"
                          >
                            <input
                              type="radio"
                              value={opt.value}
                              {...register(field.name, {
                                required: field.required
                                  ? `${field.label} est obligatoire`
                                  : false,
                              })}
                              defaultChecked={
                                initialData
                                  ? initialData[field.name] === opt.value
                                  : false
                              }
                              className="form-radio"
                            />
                            <span className="ml-2">{opt.label}</span>
                          </label>
                        ))}
                    </div>
                  );

                case "number":
                case "date":
                case "email":
                case "password":
                case "text":
                default:
                  return (
                    <div key={field.name} className={colClasses(field)}>
                      <label className="block text-sm">
                        <span className="text-gray-700">{field.label}</span>
                        <input
                          type={field.type || "text"}
                          className="block w-full mt-1 text-sm dark:border-gray-600 dark:bg-gray-700 focus:border-blue-400 focus:outline-none focus:shadow-outline-blue dark:text-gray-300 dark:focus:shadow-outline-gray form-input"
                          {...register(field.name, {
                            required: field.required
                              ? `${field.label} est obligatoire`
                              : false,
                          })}
                          defaultValue={
                            initialData ? initialData[field.name] : ""
                          }
                        />
                      </label>
                      {errors[field.name] && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors[field.name].message}
                        </p>
                      )}
                    </div>
                  );
              }
            })}
          </div>

          {/* Footer */}
          <ModalFooterComponent onClose={onClose} isEdit={!!initialData} />
        </form>
      </div>
    </div>
  );
};

AddEditModalComponent.propTypes = {
  isOpen: PropTypes.bool.isRequired, /// - contrôle si le modal est affiché
  onClose: PropTypes.func.isRequired, /// - fonction pour fermer
  onSubmit: PropTypes.func.isRequired, /// - fonction pour gérer les données envoyées
  initialData: PropTypes.object,
  subTitle: PropTypes.string,
  size: PropTypes.oneOf(["sm", "md", "lg", "xl"]),
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string,
      required: PropTypes.bool,
      options: PropTypes.array,
      rows: PropTypes.number,
      col: PropTypes.number,
      colLg: PropTypes.number,
      showIf: PropTypes.func, /// - fonction pour les champs conditionnels
    })
  ).isRequired,
};

export default AddEditModalComponent;
