import { get, post, request } from "@/utils/request";

export const area = (data?: any) => get({ type: "common/area" }, data, {}, false);
export const login = (data?: any) => get({ type: "study-power/login" }, data, {}, false);
export const userInfo = (data?: any) => get({ type: "study-power/user" }, data, {}, false);
export const product = (data?: any) => post({ type: "study-power/product" }, data, {}, false);
export const productDetail = (data?: any) => post({ type: "study-power/product/detail" }, data, {}, false);
export const upload = (data?: any) => request({ type: "study-power/upload" }, data, {}, false);
export const submit = (data?: any) => post({ type: "study-power/submit" }, data, {}, false);
export const audit = (data?: any) => get({ type: "study-power/audit" }, data, {}, false);
export const vote = (data?: any) => post({ type: "study-power/vote" }, data, {}, false);
export const edit = (data?: any) => post({ type: "study-power/edit" }, data, {}, false);
export const studyPowerProductList = (data?: any) => post({ type: "study-power/product/list" }, data, {}, false);
export const studyPowerProductUnit = (data?: any) => post({ type: "study-power/product/unit" }, data, {}, false);













