import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { dangerToast, errorToast, successToast } from "../../../utils/toastr";
import NiveauxService from "../../../services/NiveauxService";
import { checkAuthenticate } from "../../../app/providers/authSlice";
import { myroutes } from "../../../routes/routes";
import dayjs from "dayjs";
import AppLayout from "../../../layout/admin/AppLayout";
import TitleComponent from "../../../components/TitleComponent";
import DataTable from "react-data-table-component";
import AddEditModalComponent from "../../../components/AddEditModalComponent";
import { MdAdd, MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import AddButtonAndSearchComponent from "../../../components/AddButtonAndSearchComponent";

const NiveauxIndex = () => {
  const token = useSelector((state) => state.auth.token);
  const [niveaux, setNiveaux] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticate);

  /// - Ajouter les états pour ouvrir/fermer le modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNiveau, setSelectedNiveau] = useState(null);

  /// - Initialisation recherche des données
  const [search, setSearch] = useState("");

  /// - Ouvrir modal pour création
  const handleAdd = () => {
    setSelectedNiveau(null);
    setIsModalOpen(true);
  };

  /// - Ouvrir modal pour modification
  const handleEdit = async (ref) => {
    await NiveauxService.show(ref, token)
      .then((response) => {
        const data = response.data.data;
        setSelectedNiveau({
          id: data.id,
          ref: data.ref,
          libelleNiveau: data.libelleNiveau,
          isNiveauEuropeenNiveau: data.isNiveauEuropeenNiveau,
          descriptionNiveau: data.descriptionNiveau,
        });
        setIsModalOpen(true);
      })
      .catch((error) => {
        errorToast(error.response.data.message);
      });
  };

  /// - Récupérer les niveaux disponibles dans la base de données
  const fetchNiveaux = async () => {
    await NiveauxService.index(token)
      .then((response) => {
        setNiveaux(response.data.data);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des paramètres :", error);
      });
  };

  /// - Gérer la soumission du modal
  const handleSubmitModal = async (data) => {
    try {
      if (selectedNiveau) {
        await NiveauxService.update(data, token)
          .then((response) => {
            /// - Fermer le modal
            setIsModalOpen(false);

            if (response.data.status === 200) {
              /// - Actualiser la liste
              fetchNiveaux();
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
        await NiveauxService.store(data, token)
          .then((response) => {
            /// - Fermer le modal
            setIsModalOpen(false);

            if (response.data.status === 200) {
              /// - Actualiser la liste
              fetchNiveaux();
              successToast(response.data.message);

              /// - Vider le formulaire
              setSelectedNiveau(null);
            } else {
              errorToast(response.data.message);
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
      fetchNiveaux();
    } catch (error) {
      console.error("Erreur : ", error);
    }
  };

  /// - Supression d'un élément
  const onDelete = (ref) => {
    //confirm action
    dangerToast("Voulez-vous vraiment supprimer cet élément ?").then(
      (result) => {
        if (result.isConfirmed) {
          NiveauxService.delete(ref, token)
            .then((response) => {
              if (response.data.status === 200) {
                successToast(response.data.message);
              } else {
                errorToast(response.data.message);
                fetchNiveaux();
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
    fetchNiveaux();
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
      selector: (row) => row.libelleNiveau,
      sortable: true,
    },
    {
      name: "Niveau Européen",
      cell: (row) => (
        <span
          className={`px-2 py-1 font-semibold leading-tight rounded-full 
              ${
                row.isNiveauEuropeenNiveau
                  ? "text-green-700 bg-green-100 dark:bg-green-700 dark:text-green-100"
                  : "text-red-700 bg-red-100 dark:bg-red-700 dark:text-red-100"
              }`}
        >
          {row.isNiveauEuropeenNiveau ? "Oui" : "Non"}
        </span>
      ),
      sortable: true,
    },
    {
      name: "Description",
      selector: (row) => row.descriptionNiveau,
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
  const getFilteredData = niveaux.filter(
    (item) =>
      item.libelleNiveau.toLowerCase().includes(search.toLowerCase()) ||
      String(item.isNiveauEuropeenNiveau)
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      item.descriptionNiveau.toLowerCase().includes(search.toLowerCase()) ||
      item.statuts.libelleStatut.toLowerCase().includes(search.toLowerCase()) ||
      `${item.createdBy.prenoms} ${item.createdBy.nom}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <TitleComponent title={"Niveaux"} subtitle={"Liste des niveaux"} />

      <AddButtonAndSearchComponent
        search={search}
        setSearch={setSearch}
        onAdd={handleAdd}
        buttonLabel={"Ajouter un niveau"}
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
            noDataComponent="Aucun niveau trouvé"
          />
        </div>
        <AddEditModalComponent
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmitModal}
          initialData={selectedNiveau}
          subTitle={"un niveau"}
          fields={[
            { name: "libelleNiveau", label: "Libellé", required: true, col: 6 },
            {
              name: "isNiveauEuropeenNiveau",
              type: "select",
              label: "Niveau européen",
              required: true,
              options: [
                { value: true, label: "Oui" },
                { value: false, label: "Non" },
              ],
            },
            {
              name: "descriptionNiveau",
              label: "Description",
              type: "textarea",
              col: 12,
            },
          ]}
        />
      </div>
    </AppLayout>
  );
};

export default NiveauxIndex;
