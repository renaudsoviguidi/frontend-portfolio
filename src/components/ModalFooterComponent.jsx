import PropTypes from "prop-types";

const ModalFooterComponent = ({ onClose, isEdit }) => {
  return (
    <div className="flex flex-col items-center justify-end px-6 py-3 -mx-6 -mb-4 space-y-4 sm:space-y-0 sm:space-x-6 sm:flex-row bg-gray-50 sticky bottom-0">
      <button
        onClick={onClose}
        type="button"
        className="w-full px-5 py-3 text-sm font-medium border border-gray-300 rounded-lg sm:w-auto hover:border-gray-500"
      >
        Annuler
      </button>

      <button
        type="submit"
        className="w-full px-5 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg sm:w-auto hover:bg-blue-700"
      >
        {isEdit ? "Mettre à jour" : "Enregistrer"}
      </button>
    </div>
  );
};

ModalFooterComponent.propTypes = {
  onClose: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
};

export default ModalFooterComponent;
