import PropTypes from "prop-types";
import { MdClose } from "react-icons/md";

const ModalHeaderComponent = ({title, onClose}) => {
  return (
    <div>
      <div className="flex justify-between sticky top-0 bg-white pb-2">
        <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
        <button
          onClick={onClose}
          type="button"
          className="inline-flex items-center justify-center w-6 h-6 text-gray-400 hover:text-gray-700"
        >
          <MdClose />
        </button>
      </div>
    </div>
  );
};
ModalHeaderComponent.propTypes = {
  title: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ModalHeaderComponent;
