import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import LanguesService from "../../../services/LanguesService";
import { checkAuthenticate } from "../../../app/providers/authSlice";
import { myroutes } from "../../../routes/routes";
import AppLayout from "../../../layout/admin/AppLayout";
import { dangerToast, errorToast, successToast } from "../../../utils/toastr";
import dayjs from "dayjs";
import TitleComponent from "../../../components/TitleComponent";
import AddButtonAndSearchComponent from "../../../components/AddButtonAndSearchComponent";
import DataTable from "react-data-table-component";
import AddEditModalComponent from "../../../components/AddEditModalComponent";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import NiveauxService from "../../../services/NiveauxService";

const LanguesIndex = () => {
  const token = useSelector((state) => state.auth.token);
  const [langues, setLangues] = useState([]);
  const [niveaux, setNiveaux] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticate);

  /// - Ajouter les états pour ouvrir/fermer le modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLangue, setSelectedLangue] = useState(null);

  /// - Initialisation recherche des données
  const [search, setSearch] = useState("");

  /// - Ouvrir modal pour création
  const handleAdd = () => {
    setSelectedLangue(null);
    setIsModalOpen(true);
  };

  /// - Ouvrir modal pour modification
  const handleEdit = async (ref) => {
    await LanguesService.show(ref, token)
      .then((response) => {
        const data = response.data.data;
        setSelectedLangue({
          id: data.id,
          ref: data.ref,
          libelleLangue: data.libelleLangue,
          descriptionLangue: data.descriptionLangue,
          niveauId: data.niveaux?.length ? data.niveaux[0].niveaux.id : null,
          certificationLangueNiveau: data.niveaux?.length
            ? data.niveaux[0].certificationLangueNiveau
            : null,
          mentionLangueNiveau: data.niveaux?.length
            ? data.niveaux[0].mentionLangueNiveau
            : null,
          // Pour forcer l’affichage des champs conditionnels
          addDetails: !!(
            data.niveaux?.length &&
            (data.niveaux[0].certificationLangueNiveau ||
              data.niveaux[0].mentionLangueNiveau)
          ),
        });

        setIsModalOpen(true);
      })
      .catch((error) => {
        errorToast(error.response.data.message);
      });
  };

  /// - Récupérer les langues disponibles dans la base de données
  const fetchLangues = async () => {
    await LanguesService.index(token)
      .then((response) => {
        //console.log(response.data.data);
        setLangues(response.data.data);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des paramètres :", error);
      });
  };

  /// - Récupérer les niveaux disponibles dans la base de données
  const fetchNiveaux = async () => {
    await NiveauxService.index(token)
      .then((response) => {
        setNiveaux(response.data.data);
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
      // Sécuriser les champs optionnels
      const payload = {
        ...data,
        certificationLangueNiveau: data.certificationLangueNiveau || null,
        mentionLangueNiveau: data.mentionLangueNiveau || null,
      };

      const serviceCall = selectedLangue
        ? LanguesService.update(payload, token)
        : LanguesService.store(payload, token);

      const response = await serviceCall;

      // Fermer le modal
      setIsModalOpen(false);

      if (response.data.status === 200) {
        // Actualiser la liste
        fetchLangues();
        successToast(response.data.message);

        // Si ajout, réinitialiser la langue sélectionnée
        if (!selectedLangue) {
          setSelectedLangue(null);
        }
      } else {
        errorToast(response.data.message || "Une erreur est survenue");
      }
    } catch (error) {
      setIsModalOpen(false);

      if (error.response && error.response.data) {
        errorToast(error.response.data.message);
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
          LanguesService.delete(ref, token)
            .then((response) => {
              if (response.data.status === 200) {
                successToast(response.data.message);
              } else {
                errorToast(response.data.message);
                fetchLangues();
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
    fetchLangues();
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
      selector: (row) => row.libelleLangue,
      sortable: true,
    },
    {
      name: "Niveaux",
      cell: (row) =>
        row.niveaux && row.niveaux.length > 0
          ? row.niveaux.map((n) => n.niveaux?.libelleNiveau).join(", ")
          : "—",
      sortable: false,
    },
    {
      name: "Certification",
      cell: (row) =>
        (row.niveaux || []).length > 0
          ? row.niveaux
              .map((n) => n?.certificationLangueNiveau || "—")
              .join(", ")
          : "—",
    },
    {
      name: "Mention",
      cell: (row) =>
        (row.niveaux || []).length > 0
          ? row.niveaux.map((n) => n?.mentionLangueNiveau || "—").join(", ")
          : "—",
    },
    {
      name: "Description",
      selector: (row) => row.descriptionLangue,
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
  const getFilteredData = langues.filter((item) => {
    const searchLower = search.toLowerCase();

    return (
      item.libelleLangue?.toLowerCase().includes(searchLower) ||
      item.descriptionLangue?.toLowerCase().includes(searchLower) ||
      item.statuts?.libelleStatut?.toLowerCase().includes(searchLower) ||
      `${item.createdBy?.prenoms || ""} ${item.createdBy?.nom || ""}`
        .toLowerCase()
        .includes(searchLower) ||
      // Rechercher dans tous les niveaux
      (item.niveaux || []).some((n) =>
        [
          n.niveaux?.libelleNiveau,
          n.certificationLangueNiveau,
          n.mentionLangueNiveau,
        ]
          .filter(Boolean) // enlève les null
          .some((val) => val.toLowerCase().includes(searchLower))
      )
    );
  });

  return (
    <AppLayout>
      <TitleComponent title={"Langues"} subtitle={"Liste des langues"} />

      <AddButtonAndSearchComponent
        search={search}
        setSearch={setSearch}
        onAdd={handleAdd}
        buttonLabel={"Ajouter une langue"}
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
            noDataComponent="Aucune langue trouvée"
          />
        </div>
        <AddEditModalComponent
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmitModal}
          initialData={selectedLangue}
          subTitle={"une langue"}
          fields={[
            { name: "libelleLangue", label: "Libellé", required: true },
            {
              name: "descriptionLangue",
              label: "Description",
              type: "textarea",
            },
            {
              name: "niveauId",
              label: "Niveau",
              type: "select",
              required: true,
              options: niveaux.map((niveau) => ({
                value: niveau.id,
                label: niveau.libelleNiveau,
              })),
            },
            {
              name: "addDetails",
              label: "Certifier votre niveau",
              type: "switch",
            },
            {
              name: "certificationLangueNiveau",
              label: "Certification",
              type: "text",
              showIf: (values) => !!values.addDetails, // visible seulement si switch ON
            },
            {
              name: "mentionLangueNiveau",
              label: "Mention",
              type: "text",
              showIf: (values) => !!values.addDetails, // visible seulement si switch ON
            },
          ]}
        />
      </div>
    </AppLayout>
  );
};

export default LanguesIndex;
