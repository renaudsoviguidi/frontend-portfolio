import http from "./http";


class CompetencesService {
  index(token) {
    return http.get("/api/competences/index", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  store(data, token) {
    return http.post("/api/competences/store", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  show(ref, token) {
    return http.get(`/api/competences/${ref}/show`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  update(data, token) {
    return http.put(`/api/competences/update`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  delete(ref, token) {
    return http.delete(`/api/competences/${ref}/delete`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default new CompetencesService();
