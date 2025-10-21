import { Request } from "./request";
import envConfig from "@/config";

interface IS2 {
  getChartData(): Promise<any>;
}

class S2 implements IS2 {
  private baseURL: string;

  constructor() {
    if (!envConfig.S2_URL) {
      throw new Error("S2_URL is not defined in environment variables");
    }
    this.baseURL = envConfig.S2_URL;
  }

  private getRequestConfig() {
    return {
      baseURL: this.baseURL,
      timeout: 30000, // 30 seconds
    };
  }

  async getChartData() {
    const response = await Request.get(
      "/carbon-factors/get-charts-data",
      undefined,
      this.getRequestConfig()
    );
    return response.data;
  }
}

export default S2;
