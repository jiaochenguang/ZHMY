import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';

const baseURL = "https://act.yqsvip.com/dzp/dyzmttd/";
// const baseURL = "http://192.168.31.210:50005/dyzmttd/";


const instance = axios.create({
  timeout: 100000,
  baseURL: baseURL,
});

interface RequestUrl {
  type: string
}

export const get = (url: RequestUrl, params?: any, config: AxiosRequestConfig = {}, _unused?: any): Promise<AxiosResponse> => {
  return new Promise((resolve, reject) => {
    instance({
      method: "get",
      url: `${url.type}`,
      params,
      headers: {
        "Content-Type": "application/json",
      },
      ...config,
    })
      .then((response) => {
        // resolve(response);
        if (response.data.code == 0) {
          resolve(response);
        }
        if (response.data.code == 500) {
          showToast(response.data.info)
        }
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const post = (url: RequestUrl, data?: any, config: AxiosRequestConfig = {}, _unused?: any): Promise<AxiosResponse> => {
  return new Promise((resolve, reject) => {
    instance({
      method: "post",
      url: `${url.type}`,
      data: data,
      headers: {
        "Content-Type": "application/json",
      },
      ...config,
    })
      .then((response) => {
        if (response.data.code == 0) {
          resolve(response);
        }
        if (response.data.code == 500) {
          showToast(response.data.info)
        }
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const request = (url: RequestUrl, data: any, method: string, config?: AxiosRequestConfig): Promise<AxiosResponse> => {
  return new Promise((resolve, reject) => {
    instance({
      method: 'post',
      url: `${url.type}`,
      data: data,
      headers: {
        "Content-Type": "multipart/form-data",
      },
      ...config,
    })
      .then((response) => {
        // resolve(response);
        if (response.data.code == 0) {
          resolve(response);
        }
        if (response.data.code == 500) {
          showToast(response.data.info)
        }
      })
      .catch((error) => {
        reject(error);
      });
  });
};






