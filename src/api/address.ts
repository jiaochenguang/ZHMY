import { post } from "@/utils/requestTwo";

export const getorderpayindex = (data?: any) => post({ type: "getorderpayindex.api" }, data, {}, false);
export const getuseraddress = (data?: any) => post({ type: "getuseraddress.api" }, data, {}, false);
export const getorderdesc = (data?: any) => post({ type: "getorderdesc.api" }, data, {}, false);
export const getorderpay = (data?: any) => post({ type: "getorderpay.api" }, data, {}, false);
export const getorderRotes = (data?: any) => post({ type: "getorderRotes.api" }, data, {}, false);














