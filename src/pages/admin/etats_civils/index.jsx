import React, { useEffect, useState } from "react";
import AppLayout from "../../../layout/admin/AppLayout";
import { CiEdit } from "react-icons/ci";
import { MdAdd, MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { checkAuthenticate } from "../../../app/providers/authSlice";
import { myroutes } from "../../../routes/routes";
import EtatsCivilsService from "../../../services/EtatsCivilsService";
import AddEditModalComponent from "../../../components/AddEditModalComponent";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";
import dayjs from "dayjs";
import {
  dangerToast,
  errorToast,
  successToast,
} from "../../../utils/toastr";
import AddButtonAndSearchComponent from "../../../components/AddButtonAndSearchComponent";
import TitleComponent from "../../../components/TitleComponent";

const EtatsCivilsIndex = () => {
  const token = useSelector((state) => state.auth.token);
  const [etats_civils, setEtatsCivils] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticate);

  /// - Ajouter les états pour ouvrir/fermer le modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEtatCivil, setSelectedEtatCivil] = useState(null);

  /// - Initialisation recherche des données
  const [search, setSearch] = useState("");

  /// - Fonction pour ouvrir en création ou en modification

  /// - Ouvrir modal pour création
  const handleAdd = () => {
    setSelectedEtatCivil(null);
    setIsModalOpen(true);
  };

  /// - Fonction pour vider les champs du modal

  /// - Ouvrir modal pour modification
  const handleEdit = async (ref) => {
    await EtatsCivilsService.show(ref, token)
      .then((response) => {
        const data = response.data.data;
        setSelectedEtatCivil({
          id: data.id,
          ref: data.ref,
          libelleEtatCivil: data.libelleEtatCivil,
          descriptionEtatCivil: data.descriptionEtatCivil,
        });
        setIsModalOpen(true);
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          text: error.message,
        });
      });
  };

  /// - Gérer la soumission du modal
  const handleSubmitModal = async (data) => {
    try {
      if (selectedEtatCivil) {
        await EtatsCivilsService.update(data, token)
          .then((response) => {
            /// - Fermer le modal
            setIsModalOpen(false);

            if (response.data.status === 200) {
              /// - Actualiser la liste
              fetchEtatsCivils();
              successToast(response.data.message);
            } else {
              errorToast(response.data);
            }
          })
          .catch((error) => {
            //Fermer le modal
            setIsModalOpen(false);

            if (error.response && error.response.data) {
              errorToast(error.response.data.message);
            } else {
              errorToast();
            }
          });
      } else {
        await EtatsCivilsService.store(data, token)
          .then((response) => {
            /// - Fermer le modal
            setIsModalOpen(false);

            if (response.data.status === 200) {
              /// - Actualiser la liste
              fetchEtatsCivils();
              successToast(response.data.message);

              /// - Vider le formulaire
              setSelectedEtatCivil(null);
            } else {
              errorToast(response.data);
            }
          })
          .catch((error) => {
            //Fermer le modal
            setIsModalOpen(false);

            if (error.response && error.response.data) {
              errorToast(error.response.data.message);
            } else {
              errorToast();
            }
          });
      }
      setIsModalOpen(false);
      fetchEtatsCivils();
    } catch (error) {
      console.error("Erreur :", error);
    }
  };

  /// - Supression d'un élément
  const onDelete = (ref) => {
    //confirm action
    dangerToast("Voulez-vous vraiment supprimer cet élément ?").then(
      (result) => {
        if (result.isConfirmed) {
          EtatsCivilsService.delete(ref, token)
            .then((response) => {
              if (response.data.status === 200) {
                successToast(response.data.message);
              } else {
                errorToast(response.data.message);
                fetchEtatsCivils();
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

  /// - Récupérer les états civils disponibles dans la base de données
  const fetchEtatsCivils = async () => {
    await EtatsCivilsService.index(token)
      .then((response) => {
        //console.log(response.data.data);
        setEtatsCivils(response.data.data);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des paramètres :", error);
      });
  };

  useEffect(() => {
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
      name: "Libellé",
      selector: (row) => row.libelleEtatCivil,
      sortable: true,
    },
    {
      name: "Description",
      selector: (row) => row.descriptionEtatCivil,
      sortable: false,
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
  const getFilteredData = etats_civils.filter(
    (item) =>
      item.libelleEtatCivil.toLowerCase().includes(search.toLowerCase()) ||
      item.descriptionEtatCivil.toLowerCase().includes(search.toLowerCase()) ||
      item.statuts.libelleStatut.toLowerCase().includes(search.toLowerCase()) ||
      `${item.createdBy.prenoms} ${item.createdBy.nom}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <AppLayout>

      <TitleComponent
        title={"États Civils"}
        subtitle={"Liste des états civils"}
      />

      <AddButtonAndSearchComponent
        search={search}
        setSearch={setSearch}
        onAdd={handleAdd}
        buttonLabel={"Ajouter un état civil"}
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
            noDataComponent="Aucun état civil trouvé"
          />
        </div>
        <AddEditModalComponent
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmitModal}
          initialData={selectedEtatCivil}
          subTitle={"un état civil"}
          fields={[
            { name: "libelleEtatCivil", label: "Libellé", required: true },
            {
              name: "descriptionEtatCivil",
              label: "Description",
              type: "textarea",
            },
          ]}
        />
      </div>
    </AppLayout>
  );
};

export default EtatsCivilsIndex;
