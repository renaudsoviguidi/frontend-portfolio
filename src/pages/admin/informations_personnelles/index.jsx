import React, { useEffect, useState } from "react";
import AppLayout from "../../../layout/admin/AppLayout";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import InformationsPersonnellesService from "../../../services/InformationsPersonnellesService";
import { dangerToast, errorToast, successToast } from "../../../utils/toastr";
import PaysService from "../../../services/PaysService";
import EtatsCivilsService from "../../../services/EtatsCivilsService";
import { checkAuthenticate } from "../../../app/providers/authSlice";
import { myroutes } from "../../../routes/routes";
import dayjs from "dayjs";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import TitleComponent from "../../../components/TitleComponent";
import AddButtonAndSearchComponent from "../../../components/AddButtonAndSearchComponent";
import DataTable from "react-data-table-component";
import AddEditModalComponent from "../../../components/AddEditModalComponent";
import DetailModalInfosComponent from "../../../components/DetailModalInfosComponent";
import { FaEye } from "react-icons/fa";

const InformationsPersonnellesIndex = () => {
  const token = useSelector((state) => state.auth.token);
  const [infos_personnelles, setInfosPersonnelles] = useState([]);
  const [pays, setPays] = useState([]);
  const [etats_civils, setEtatsCivils] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticate);

  /// - Ajouter les états pour ouvrir/fermer le modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInfoPersonnelle, setSelectedInfoPersonnelle] = useState(null);

  /// état pour gérer le modal de détails
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);

  /// fonction pour ouvrir le modal avec une ligne donnée
  const handleView = (row) => {
    setSelectedDetail(row);
    setIsDetailModalOpen(true);
  };

  /// - Initialisation recherche des données
  const [search, setSearch] = useState("");

  /// - Ouvrir modal pour création
  const handleAdd = () => {
    setSelectedInfoPersonnelle(null);
    setIsModalOpen(true);
  };

  /// - Ouvrir modal pour modification
  const handleEdit = async (ref) => {
    await InformationsPersonnellesService.show(ref, token)
      .then((response) => {
        const data = response.data.data;
        //console.log("Ref : ", token);
        setSelectedInfoPersonnelle({
          id: data.id,
          ref: data.ref,
          titreInformation: data.titreInformation,
          nomInformation: data.nomInformation,
          prenomsInformation: data.prenomsInformation,
          emailInformation: data.emailInformation,
          telephoneInformation: data.telephoneInformation,
          ddnInformation: data.ddnInformation,
          genreInformation: data.genreInformation,
          resumeInformation: data.resumeInformation,
          villeInformation: data.villeInformation,
          adresseInformation: data.adresseInformation,
          codePostalInformation: data.codePostalInformation,
          mobiliteInformation: data.mobiliteInformation,
          permisInformation: data.permisInformation,
          etatCivilId: data.etatscivils.id,
          paysId: data.pays.id,
        });

        setIsModalOpen(true);
      })
      .catch((error) => {
        errorToast(error.response.data.message);
      });
  };

  /// - Récupérer les informations personnelles disponibles dans la base de données
  const fetchInformationsPersonnelles = async () => {
    await InformationsPersonnellesService.index(token)
      .then((response) => {
        //console.log(response.data.data);
        setInfosPersonnelles(response.data.data);
      })
      .catch((error) => {
        if (error.response && error.response.data) {
          errorToast(error.response.data.message);
        } else {
          errorToast();
        }
      });
  };

  /// - Récupérer les pays disponibles dans la base de données
  const fetchPays = async () => {
    await PaysService.index(token)
      .then((response) => {
        //console.log(response.data.data);
        setPays(response.data.data);
      })
      .catch((error) => {
        if (error.response && error.response.data) {
          errorToast(error.response.data.message);
        } else {
          errorToast();
        }
      });
  };

  /// - Récupérer les pays disponibles dans la base de données
  const fetchEtatsCivils = async () => {
    await EtatsCivilsService.index(token)
      .then((response) => {
        //console.log(response.data.data);
        setEtatsCivils(response.data.data);
      })
      .catch((error) => {
        if (error.response && error.response.data) {
          errorToast(error.response.data.message);
        } else {
          errorToast();
        }
      });
  };

  /// - Gérer la soumission du modal
  const handleSubmitModal = async (data) => {
    try {
      const formData = new FormData();

      // Liste des champs obligatoires côté backend
      const requiredFields = [
        "titreInformation",
        "nomInformation",
        "prenomsInformation",
        "emailInformation",
        "telephoneInformation",
        "genreInformation",
        "resumeInformation",
      ];

      // Ajouter les champs obligatoires
      requiredFields.forEach((field) => {
        const value = data[field];
        if (value !== undefined && value !== null && value !== "") {
          formData.append(field, value.toString());
        } else {
          console.warn(`Champ obligatoire manquant: ${field}`);
        }
      });

      // Ajouter les champs optionnels seulement s'ils ont une valeur
      const optionalFields = [
        "id",
        "ref",
        "ddnInformation",
        "villeInformation",
        "adresseInformation",
        "codePostalInformation",
        "mobiliteInformation",
        "permisInformation",
        "etatCivilId",
        "paysId",
      ];

      optionalFields.forEach((field) => {
        const value = data[field];
        if (value !== undefined && value !== null && value !== "") {
          formData.append(field, value.toString());
        }
      });

      // Gestion spéciale pour le fichier
      if (data.pathProfilInformation && data.pathProfilInformation.length > 0) {
        formData.append("pathProfilInformation", data.pathProfilInformation[0]);
      }

      const serviceCall = selectedInfoPersonnelle
        ? InformationsPersonnellesService.update(formData, token)
        : InformationsPersonnellesService.store(formData, token);

      const response = await serviceCall;

      // Fermer le modal
      setIsModalOpen(false);

      if (response.data.status === 200) {
        // Actualiser la liste
        fetchInformationsPersonnelles();
        successToast(response.data.message);

        // Si ajout, réinitialiser la langue sélectionnée
        if (!selectedInfoPersonnelle) {
          setSelectedInfoPersonnelle(null);
        }
      } else {
        errorToast(response.data.message || "Une erreur est survenue");
      }
    } catch (error) {
      setIsModalOpen(false);

      if (error.response && error.response.data) {
        // Affichage détaillé des erreurs de validation
        if (
          error.response.data.data &&
          Array.isArray(error.response.data.data)
        ) {
          const errorMessages = error.response.data.data.join("\n");
          errorToast(`Erreurs de validation:\n${errorMessages}`);
        } else {
          errorToast(error.response.data.message);
        }
      } else {
        errorToast("Erreur inattendue");
      }
    }
  };

  /// - Supression d'un élément
  const onDelete = (ref) => {
    //confirm action
    dangerToast("Voulez-vous vraiment supprimer cet élément ?").then(
      (result) => {
        if (result.isConfirmed) {
          InformationsPersonnellesService.delete(ref, token)
            .then((response) => {
              if (response.data.status !== 200) {
                errorToast(response.data.message);
              } else {
                successToast(response.data.message);
                fetchInformationsPersonnelles();
              }
            })
            .catch((error) => {
              if (error.response && error.response.data) {
                errorToast(error.response.data.message);
              } else {
                errorToast("Erreur inattendue");
              }
            });
        }
      }
    );
  };

  useEffect(() => {
    fetchInformationsPersonnelles();
    fetchPays();
    fetchEtatsCivils();
    /// - Vérifier si l'utilisateur est connecté lors du chargement de l'application
    dispatch(checkAuthenticate());
    if (!isAuthenticated) {
      /// - Redirection vers login
      navigate(myroutes.login);
    }
  }, [dispatch, isAuthenticated, navigate, token]);

  /// - Colonnes pour datatables
  const columns = [
    {
      name: "#",
      selector: (row, index) => index + 1,
      sortable: true,
      width: "60px",
    },
    {
      name: "Titre",
      selector: (row) => row.titreInformation,
      sortable: true,
    },
    {
      name: "Nom et Prénom(s)",
      selector: (row) => `${row.nomInformation} ${row.prenomsInformation}`,
      sortable: true,
    },
    {
      name: "Statut",
      cell: (row) => (
        <span
          className={`px-2 py-1 font-semibold leading-tight rounded-full 
                ${
                  row.statuts.libelleStatut === "ACTIF"
                    ? "text-green-700 bg-green-100 dark:bg-green-700 dark:text-green-100"
                    : "text-red-700 bg-red-100 dark:bg-red-700 dark:text-red-100"
                }`}
        >
          {row.statuts.libelleStatut === "ACTIF" ? "Actif" : "Inactif"}
        </span>
      ),
      sortable: true,
    },
    {
      name: "Modifié par",
      selector: (row) => `${row.createdBy.prenoms} ${row.createdBy.nom}`,
      sortable: true,
    },
    {
      name: "Date modification",
      selector: (row) => dayjs(row.updatedAt).format("YYYY-MM-DD H:m:s"),
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex items-center space-x-4 text-sm">
          <button
            onClick={() => handleView(row)}
            className="flex items-center justify-between py-2 text-sm font-medium leading-5 text-blue-600 rounded-lg dark:text-gray-400 focus:outline-none focus:shadow-outline-gray"
          >
            <FaEye className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleEdit(row.ref)}
            className="flex items-center justify-between py-2 text-sm font-medium leading-5 text-yellow-700 rounded-lg dark:text-gray-400 focus:outline-none focus:shadow-outline-gray"
          >
            <CiEdit className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(row.ref)}
            className="flex items-center justify-between py-2 text-sm font-medium leading-5 text-red-600 rounded-lg dark:text-gray-400 focus:outline-none focus:shadow-outline-gray"
          >
            <MdDelete className="w-5 h-5" />
          </button>
        </div>
      ),
    },
  ];

  /// - Initialisation en français des numérotations par page
  const paginationComponentOptions = {
    rowsPerPageText: "Lignes par page :",
    rangeSeparatorText: "sur",
    selectAllRowsItem: true,
    selectAllRowsItemText: "Tous",
  };

  /// - Fonction pour le filtrage
  const getFilteredData = infos_personnelles.filter((item) => {
    const searchLower = search.toLowerCase();

    return (
      item.titreInformation?.toLowerCase().includes(searchLower) ||
      item.nomInformation?.toLowerCase().includes(searchLower) ||
      item.prenomsInformation?.toLowerCase().includes(searchLower) ||
      item.emailInformation?.toLowerCase().includes(searchLower) ||
      item.telephoneInformation?.toLowerCase().includes(searchLower) ||
      item.genreInformation?.toLowerCase().includes(searchLower) ||
      item.villeInformation?.toLowerCase().includes(searchLower) ||
      item.adresseInformation?.toLowerCase().includes(searchLower) ||
      item.codePostalInformation?.toLowerCase().includes(searchLower) ||
      item.mobiliteInformation?.toLowerCase().includes(searchLower) ||
      item.permisInformation?.toLowerCase().includes(searchLower) ||
      item.resumeInformation?.toLowerCase().includes(searchLower) ||
      item.pays?.libellePays?.toLowerCase().includes(searchLower) ||
      item.etatscivils?.libelleEtatCivil?.toLowerCase().includes(searchLower) ||
      item.statuts?.libelleStatut?.toLowerCase().includes(searchLower) ||
      `${item.createdBy?.prenoms || ""} ${item.createdBy?.nom || ""}`
        .toLowerCase()
        .includes(searchLower) ||
      `${item.updatedBy?.prenoms || ""} ${item.updatedBy?.nom || ""}`
        .toLowerCase()
        .includes(searchLower)
    );
  });

  return (
    <AppLayout>
      <TitleComponent
        title={"Informations Personnelles"}
        subtitle={"Liste des informations personnelles"}
      />

      <AddButtonAndSearchComponent
        search={search}
        setSearch={setSearch}
        onAdd={handleAdd}
        buttonLabel={"Ajouter une information personnelle"}
      />

      <div className="mb-8 w-full overflow-hidden rounded-lg shadow-xs">
        <div className="w-full overflow-x-auto">
          <DataTable
            columns={columns}
            data={getFilteredData}
            pagination
            paginationComponentOptions={paginationComponentOptions} /// - Pagination en français
            highlightOnHover
            striped
            noDataComponent="Aucune information personnelle trouvée"
          />
        </div>
        <AddEditModalComponent
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmitModal}
          initialData={selectedInfoPersonnelle}
          subTitle={"une information personnelle"}
          size="lg"
          // Configuration des champs pour le modal (VERSION CORRIGÉE)
          fields={[
            {
              name: "titreInformation",
              label: "Titre",
              type: "text",
              col: 6,
              required: true,
            },
            {
              name: "nomInformation",
              label: "Nom",
              type: "text",
              col: 6,
              required: true,
            },
            {
              name: "prenomsInformation",
              label: "Prénom(s)",
              type: "text",
              col: 6,
              required: true,
            },
            {
              name: "emailInformation",
              label: "Email",
              type: "email",
              col: 6,
              required: true,
            },
            {
              name: "telephoneInformation",
              label: "Téléphone",
              type: "text",
              col: 6,
              required: true,
            },
            {
              name: "ddnInformation",
              label: "Date de naissance",
              type: "date",
              col: 6,
              required: false,
            },
            {
              name: "genreInformation",
              label: "Genre",
              type: "select",
              col: 6,
              required: true,
              options: [
                { value: "Homme", label: "Homme" },
                { value: "Femme", label: "Femme" },
              ],
            },
            {
              name: "pathProfilInformation",
              label: "Photo de profil",
              type: "file",
              col: 6,
              required: false,
            },
            {
              name: "resumeInformation",
              label: "Résumé",
              type: "textarea",
              rows: 4,
              col: 12,
              required: true, // Obligatoire côté backend
            },
            {
              name: "addDetails",
              label: "Ajouter plus de détails",
              type: "switch",
              col: 12,
            },
            // Champs conditionnels - tous optionnels
            {
              name: "villeInformation",
              label: "Ville",
              type: "text",
              col: 6,
              required: false,
              showIf: (values) => !!values.addDetails,
            },
            {
              name: "adresseInformation",
              label: "Adresse",
              type: "text",
              col: 6,
              required: false,
              showIf: (values) => !!values.addDetails,
            },
            {
              name: "codePostalInformation",
              label: "Code postal",
              type: "text",
              col: 6,
              required: false,
              showIf: (values) => !!values.addDetails,
            },
            {
              name: "permisInformation",
              label: "Permis",
              type: "text",
              col: 6,
              required: false,
              showIf: (values) => !!values.addDetails,
            },
            {
              name: "etatCivilId",
              label: "État civil",
              type: "select",
              col: 6,
              required: false,
              showIf: (values) => !!values.addDetails,
              options: etats_civils.map((etat) => ({
                value: etat.id,
                label: etat.libelleEtatCivil,
              })),
            },
            {
              name: "paysId",
              label: "Pays",
              type: "select",
              col: 6,
              required: false,
              showIf: (values) => !!values.addDetails,
              options: pays.map((p) => ({
                value: p.id,
                label: p.nompaysPays,
              })),
            },
            {
              name: "mobiliteInformation",
              label: "Mobilité",
              type: "text",
              col: 12,
              required: false,
              showIf: (values) => !!values.addDetails,
            },
          ]}
        />

        <DetailModalInfosComponent
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          data={selectedDetail}
        />
      </div>
    </AppLayout>
  );
};

export default InformationsPersonnellesIndex;
