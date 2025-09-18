import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
interface ApiProps extends AxiosRequestConfig {
  url: string;
  method: AxiosRequestConfig['method'];
}
const httpService = async ({
  url,
  method,
  ...rest
}: ApiProps): Promise<AxiosResponse<any>> => {
  try {
    const config: AxiosRequestConfig = {
      url,
      method,
      ...rest,
    };
    const response = await axios(config);
    return response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Axios Error:', error.response?.data || error.message);
      throw error;
    } else {
      console.error('Unexpected Error:', error);
      throw new Error('Unexpected error occurred');
    }
  }
};
export { httpService };
