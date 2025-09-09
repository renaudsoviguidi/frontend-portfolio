import http from "./http";


class SettingsService {
  settings(token) {
    return http.get("/api/admin/settings", {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}

export default new SettingsService();
