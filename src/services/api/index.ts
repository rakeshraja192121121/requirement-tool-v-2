import request, { setHeaderToken } from '../instance';
type RequestParams = {
  method: string;
  url: string;
  dataOrParams?: any;
  config?: object;
};
export default class API {
  static request({
    method,
    url,
    dataOrParams = {},
    config = {},
  }: RequestParams) {
    const token = '';
    setHeaderToken(token);
    return request({
      url,
      method,
      ...(method === 'GET' ? { params: dataOrParams } : { data: dataOrParams }),
      ...config,
    });
  }

  static get(url: string, params: any = {}, config: object = {}) {
    return this.request({ method: 'GET', url, dataOrParams: params, config });
  }

  static post(url: string, data: any = {}, config: object = {}) {
    return this.request({ method: 'POST', url, dataOrParams: data, config });
  }

  static put(url: string, data: any = {}, config: object = {}) {
    return this.request({ method: 'PUT', url, dataOrParams: data, config });
  }

  static patch(url: string, data: any = {}, config: object = {}) {
    return this.request({ method: 'PATCH', url, dataOrParams: data, config });
  }

  static delete(url: string, data: any = {}, config: object = {}) {
    return this.request({ method: 'DELETE', url, dataOrParams: data, config });
  }
}
