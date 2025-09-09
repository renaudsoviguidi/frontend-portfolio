import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import AppLayout from "../../../layout/admin/AppLayout";
import { myroutes } from "../../../routes/routes";
import { checkAuthenticate } from "../../../app/providers/authSlice";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  /// - Vérifiez si l'utilisateur est connecté
  const dispatch = useDispatch();

  /// - Pour la navigation vers les autres pages
  const navigate = useNavigate();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticate);

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté lors du chargement de l'application
    dispatch(checkAuthenticate());
    if (!isAuthenticated) {
      /// - Redirection vers login
      navigate(myroutes.login);
    }

  }, [dispatch, isAuthenticated, navigate]);

  return (
    <React.Fragment>
      <AppLayout>
        <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">
          Dashboard
        </h2>
      </AppLayout>
    </React.Fragment>
  );
};

export default Dashboard;
