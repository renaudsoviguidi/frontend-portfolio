import React, { useId } from "react";
import PropTypes from "prop-types";

const LevelSlider = ({ value, onChange }) => {
  const niveaux = ["Notions", "Fonctionnel", "Maitrise", "Expertise", "Excellence"];

  // Couleurs associées
  const colors = [
    "#dc2626",
    "#f97316",
    "#eab308",
    "#80cc12",
    "#24b868",
  ];

  const currentColor = colors[value] || "#2563eb"; // fallback bleu

  // Id unique pour isoler le style par instance du slider
  const uniqueId = useId();

  return (
    <div className="w-full">
      <label className="block text-sm">
        <span className="text-gray-700">Niveau</span>
        <input
          id={`slider-${uniqueId}`}
          type="range"
          min="0"
          max={niveaux.length - 1}
          step="1"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className={`w-full cursor-pointer appearance-none h-2 rounded-lg slider-${uniqueId}`}
          style={{
            background: `linear-gradient(to right, ${currentColor} ${
              (value / (niveaux.length - 1)) * 100
            }%, #e5e7eb ${(value / (niveaux.length - 1)) * 100}%)`,
          }}
        />

        {/* Styles spécifiques à ce slider uniquement */}
        <style>{`
          .slider-${uniqueId}::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: ${currentColor};
            cursor: pointer;
            border: 2px solid white;
            box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
          }
          .slider-${uniqueId}::-moz-range-thumb {
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: ${currentColor};
            cursor: pointer;
            border: 2px solid white;
            box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
          }
        `}</style>

        <div className="flex justify-between mt-2">
          {niveaux.map((niveau, index) => (
            <div
              key={index}
              className={`text-sm ${
                value === index ? "font-semibold text-gray-900" : "text-gray-500"
              }`}
            >
              {niveau}
            </div>
          ))}
        </div>
      </label>
    </div>
  );
};

LevelSlider.propTypes = {
  value: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default LevelSlider;
