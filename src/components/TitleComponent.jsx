import PropTypes from "prop-types";
import { MdAdd } from "react-icons/md";

const TitleComponent = ({
  title,
  subtitle,
}) => {
  return (
    <div>
      <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">
        {title}
      </h2>

      {subtitle && (
        <h4 className="mb-4 text-lg font-semibold text-gray-600 dark:text-gray-300">
          {subtitle}
        </h4>
      )}
    </div>
  );
};

TitleComponent.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

export default TitleComponent;
