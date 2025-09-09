import http from "./http";


class LanguesService {
  index(token) {
    return http.get("/api/langues/index", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  store(data, token) {
    return http.post("/api/langues/store", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  show(ref, token) {
    return http.get(`/api/langues/${ref}/show`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  update(data, token) {
    return http.put(`/api/langues/update`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  delete(ref, token) {
    return http.delete(`/api/langues/${ref}/delete`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default new LanguesService();
