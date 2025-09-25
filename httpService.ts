// httpService.ts
import { apiClient } from "./apiClient";

class HttpService {
  private readonly http;

  constructor() {
    this.http = apiClient;
  }

  public _get(url: string, config = {}) {
    console.log("config",config);
    return this.http.get(url, config);
  }

  public _post(url: string, data={}, config = {}) {
    return this.http.post(url, data, config);
  }
}

export const httpService = new HttpService();
export default HttpService;
