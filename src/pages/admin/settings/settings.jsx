import React, { useEffect, useState } from "react";
import AppLayout from "../../../layout/admin/AppLayout";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { checkAuthenticate } from "../../../app/providers/authSlice";
import { myroutes } from "../../../routes/routes";
import { FaIdCard, FaLanguage } from "react-icons/fa";
import SettingsService from "../../../services/SettingsService";
import { SiLevelsdotfyi, SiSocialblade } from "react-icons/si";
import { GiSkills } from "react-icons/gi";

const Settings = () => {
  /// - Vérifiez si l'utilisateur est connecté
  const dispatch = useDispatch();

  /// - Pour la navigation vers les autres pages
  const navigate = useNavigate();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticate);

  const token = useSelector((state) => state.auth.token);

  const [stats, setStats] = useState({
    roles: 0,
    statuts: 0,
    etats_civils: 0,
    reseaux_sociaux: 0,
    competences: 0,
    niveaux: 0,
    langues: 0,
  });

  // Fonction pour charger les données depuis le backend
  const loadSettings = () => {
    SettingsService.settings(token)
      .then((response) => {
        setStats(response.data.data);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des paramètres :", error);
      });
  };

  useEffect(() => {
    /// - Vérifier si l'utilisateur est connecté lors du chargement de l'application
    loadSettings();
    dispatch(checkAuthenticate());
    if (!isAuthenticated) {
      /// - Redirection vers login
      navigate(myroutes.login);
    }
  }, [dispatch, isAuthenticated, navigate, token]);

  return (
    <React.Fragment>
      <AppLayout>
        <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">
          Paramètres
        </h2>

        {/* Cards */}
        <div className="grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-4">
          {/* Etats civils */}
          <Link to={myroutes.etats_civils_index}>
            <div className="flex items-center p-4 bg-white rounded-lg shadow-xs dark:bg-gray-800">
              <div className="p-3 mr-4 text-orange-500 bg-orange-100 rounded-full dark:text-orange-100 dark:bg-orange-500">
                <FaIdCard className="h-5 w-5" />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  États Civils
                </p>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                  {stats.etats_civils}
                </p>
              </div>
            </div>
          </Link>

          {/* Réseaux sociaux */}
          <Link to={myroutes.reseaux_sociaux_index}>
            <div className="flex items-center p-4 bg-white rounded-lg shadow-xs dark:bg-gray-800">
              <div className="p-3 mr-4 text-green-500 bg-green-100 rounded-full dark:text-green-100 dark:bg-green-500">
                <SiSocialblade className="h-5 w-5" />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Réseaux sociaux
                </p>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                  {stats.reseaux_sociaux}
                </p>
              </div>
            </div>
          </Link>

          {/* Compétences */}
          <Link to={myroutes.competences_index}>
            <div className="flex items-center p-4 bg-white rounded-lg shadow-xs dark:bg-gray-800">
              <div className="p-3 mr-4 text-blue-500 bg-blue-100 rounded-full dark:text-blue-100 dark:bg-blue-500">
                <GiSkills className="h-5 w-5" />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Compétences
                </p>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                  {stats.competences}
                </p>
              </div>
            </div>
          </Link>

          {/* Niveaux */}
          <Link to={myroutes.niveaux_index}>
            <div className="flex items-center p-4 bg-white rounded-lg shadow-xs dark:bg-gray-800">
              <div className="p-3 mr-4 text-red-500 bg-red-100 rounded-full dark:text-red-100 dark:bg-red-500">
                <SiLevelsdotfyi className="h-5 w-5" />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Niveaux
                </p>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                  {stats.niveaux}
                </p>
              </div>
            </div>
          </Link>

          {/* lANGUES */}
          <Link to={myroutes.langues_index}>
            <div className="flex items-center p-4 bg-white rounded-lg shadow-xs dark:bg-gray-800">
              <div className="p-3 mr-4 text-orange-500 bg-orange-100 rounded-full dark:text-orange-100 dark:bg-orange-500">
                <FaLanguage className="h-5 w-5" />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Langues
                </p>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                  {stats.langues}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </AppLayout>
    </React.Fragment>
  );
};

export default Settings;
