import http from "./http";


class PaysService {
  index(token) {
    return http.get("/api/pays/index", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default new PaysService();
