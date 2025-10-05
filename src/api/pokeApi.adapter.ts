import axios from "axios";

export interface HttpAdapter {
  get<T>(url: string): Promise<T>;
}

export class AxiosAdapter implements HttpAdapter {
  private readonly axios = axios;

  async get<T>(url: string): Promise<T> {
    const { data } = await this.axios.get<T>(url);
    return data;
  }
}

export class FetchAdapter implements HttpAdapter {
  async get<T>(url: string): Promise<T> {
    const res = await fetch(url);
    const data = (await res.json()) as T;
    return data;
  }
}
