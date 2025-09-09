import http from "./http";

class InformationsPersonnelles {
  index(token) {
    return http.get("/api/infos-personnelles/index", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  store(data, token) {
    return http.post("/api/infos-personnelles/store", data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
  }

  show(ref, token) {
    return http.get(`/api/infos-personnelles/${ref}/show`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  update(data, token) {
    return http.put(`/api/infos-personnelles/update`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
  }

  delete(ref, token) {
    return http.delete(`/api/infos-personnelles/${ref}/delete`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default new InformationsPersonnelles();
