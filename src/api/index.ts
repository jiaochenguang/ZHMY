import { get, post, request } from "@/utils/request";

export const login = (data?: any) => get({ type: "hebei-paint/login" }, data, {}, false);
export const save = (data?: any) => post({ type: "hebei-paint/save" }, data, {}, false);
export const user = (data?: any) => get({ type: "hebei-paint/user" }, data, {}, false);
export const upload = (data?: any) => request({ type: "hebei-paint/upload" }, data, {}, false);

















