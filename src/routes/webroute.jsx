import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from '../pages/admin/dashboard/dashboard';
import Login from '../pages/admin/auth/login';
import { myroutes } from "./routes";
import Settings from '../pages/admin/settings/settings';
import EtatsCivilsIndex from '../pages/admin/etats_civils/index';
import ReseauxSociauxIndex from '../pages/admin/reseaux_sociaux';
import CompetencesIndex from '../pages/admin/competences';
import NiveauxIndex from '../pages/admin/niveaux';
import LanguesIndex from '../pages/admin/langues';
import InformationsPersonnellesIndex from '../pages/admin/informations_personnelles';

const Webroute = () => {
  return (
   <BrowserRouter>
    <Routes>
        <Route path={myroutes.dashboard} name="dashboard" element={<Dashboard />} />
        <Route path={myroutes.login} name="login" element={<Login />} />
        <Route path={myroutes.settings} name="settings" element={<Settings />} />
        <Route path={myroutes.etats_civils_index} name="etats_civils_index" element={<EtatsCivilsIndex />} />
        <Route path={myroutes.reseaux_sociaux_index} name="reseaux_sociaux_index" element={<ReseauxSociauxIndex />} />
        <Route path={myroutes.competences_index} name="competences_index" element={<CompetencesIndex />} />
        <Route path={myroutes.niveaux_index} name="niveaux_index" element={<NiveauxIndex />} />
        <Route path={myroutes.langues_index} name="langues_index" element={<LanguesIndex />} />
        <Route path={myroutes.infos_personnelles_index} name="infos_personnelles_index" element={<InformationsPersonnellesIndex />} />
    </Routes>
   </BrowserRouter>
  )
}
export default Webroute

