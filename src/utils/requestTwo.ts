import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

import { Icon, showToast, closeToast, showLoadingToast } from 'vant';

const baseURL = "https://dt.yqsvip.com/dydtb/dtx/dtcomh5/";

const instance = axios.create({
  timeout: 100000,
  baseURL: baseURL,
});

interface RequestUrl {
  type: string
}

export const post = (url: RequestUrl, data?: any, config: AxiosRequestConfig = {}, _unused?: any): Promise<AxiosResponse> => {
  return new Promise((resolve, reject) => {
    instance({
      method: "post",
      url: `${url.type}`,
      data: data,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      ...config,
    })
      .then((response) => {
        if (response.data.code == 200) {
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






