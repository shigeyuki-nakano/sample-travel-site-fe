import type { AspidaClient, BasicHeaders } from 'aspida';
import type { Methods as Methods_1os56rm } from './v1/contents';

const api = <T>({ baseURL, fetch }: AspidaClient<T>) => {
  const prefix = (baseURL === undefined ? 'http://localhost:8080' : baseURL).replace(/\/$/, '');
  const PATH0 = '/v1/contents';
  const GET = 'GET';

  return {
    v1: {
      contents: {
        /**
         * 宿泊施設の一覧を id 昇順で返す。
         * @returns 成功
         */
        get: (option?: { config?: T | undefined } | undefined) =>
          fetch<Methods_1os56rm['get']['resBody'], BasicHeaders, Methods_1os56rm['get']['status']>(prefix, PATH0, GET, option).json(),
        /**
         * 宿泊施設の一覧を id 昇順で返す。
         * @returns 成功
         */
        $get: (option?: { config?: T | undefined } | undefined) =>
          fetch<Methods_1os56rm['get']['resBody'], BasicHeaders, Methods_1os56rm['get']['status']>(prefix, PATH0, GET, option).json().then(r => r.body),
        $path: () => `${prefix}${PATH0}`,
      },
    },
  };
};

export type ApiInstance = ReturnType<typeof api>;
export default api;
