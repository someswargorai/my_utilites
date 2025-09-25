import HttpService from "../httpService";

class product {
  private readonly http;

  constructor() {
    this.http = new HttpService();
  }

  public async getLeaveStats() {
    const res = await this.http._get("/products",{
        timeout:4000,
        headers:{
            Authorization:"segseg"
        }
    });
    return res?.data;
  }
}

export const productService = new product();
