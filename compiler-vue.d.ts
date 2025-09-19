import * as axios from "axios";
// compiler-vue.d.ts
//用于解决axios的报错问题
declare module "axios" {
  interface AxiosInstance {
    (config: AxiosRequestConfig): Promise<any>;
  }
}
