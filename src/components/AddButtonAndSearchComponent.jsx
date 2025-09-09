import { MdAdd } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const AddButtonAndSearchComponent = ({
  search,
  setSearch,
  onAdd,
  buttonLabel,
  to
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
        navigate(to); /// - Redirection vers une page
    } else if (onAdd) {
        onAdd(); /// - Ouverture d'un modal
    }
  }
  return (
    <div className="flex justify-between items-center mb-4">
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="block px-4 py-2 text-sm dark:border-gray-600 leading-5 dark:bg-gray-700 focus:border-blue-400 focus:outline-none focus:shadow-outline-blue dark:text-gray-300 dark:focus:shadow-outline-gray form-input w-1/3"
      />
      <button
        onClick={handleClick}
        className="flex items-center justify-between px-4 py-2 text-sm font-medium leading-5 text-white transition-colors duration-150 bg-blue-600 border border-transparent rounded-lg active:bg-blue-600 hover:bg-blue-700 focus:outline-none focus:shadow-outline-blue"
      >
        <MdAdd />
        <span>{buttonLabel}</span>
      </button>
    </div>
  );
};

export default AddButtonAndSearchComponent;
