import { get, post, request } from "@/utils/request";

export const login = (data?: any) => post({ type: "save" }, data, {}, false);
export const question = (data?: any) => post({ type: "question" }, data, {}, false);
export const user = (data?: any) => get({ type: "user" }, data, {}, false);
export const saveLog = (data?: any) => post({ type: "saveLog" }, data, {}, false);
export const submit = (data?: any) => post({ type: "submit" }, data, {}, false);



















