import http from "./http";


class ReseauxSociauxService {
  index(token) {
    return http.get("/api/reseaux-sociaux/index", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  store(data, token) {
    return http.post("/api/reseaux-sociaux/store", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  show(ref, token) {
    return http.get(`/api/reseaux-sociaux/${ref}/show`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  update(data, token) {
    return http.put(`/api/reseaux-sociaux/update`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  delete(ref, token) {
    return http.delete(`/api/reseaux-sociaux/${ref}/delete`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default new ReseauxSociauxService();
