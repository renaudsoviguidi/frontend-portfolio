import http from "./http";


class NiveauxService {
  index(token) {
    return http.get("/api/niveaux/index", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  store(data, token) {
    return http.post("/api/niveaux/store", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  show(ref, token) {
    return http.get(`/api/niveaux/${ref}/show`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  update(data, token) {
    return http.put(`/api/niveaux/update`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  delete(ref, token) {
    return http.delete(`/api/niveaux/${ref}/delete`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default new NiveauxService();
