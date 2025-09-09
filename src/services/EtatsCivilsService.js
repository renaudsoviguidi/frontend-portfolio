import http from "./http";


class EtatsCivilsService {
  index(token) {
    return http.get("/api/etats-civils/index", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  store(data, token) {
    return http.post("/api/etats-civils/store", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  show(ref, token) {
    return http.get(`/api/etats-civils/${ref}/show`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  update(data, token) {
    return http.put(`/api/etats-civils/update`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  delete(ref, token) {
    return http.delete(`/api/etats-civils/${ref}/delete`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default new EtatsCivilsService();
