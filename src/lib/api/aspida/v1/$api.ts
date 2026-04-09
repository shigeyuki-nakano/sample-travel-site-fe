import type { AspidaClient, BasicHeaders } from 'aspida';
import type { Methods as Methods_1to6za8 } from './contents';
import type { Methods as Methods_a956kf } from './contents/_contentId@number/like';

const api = <T>({ baseURL, fetch }: AspidaClient<T>) => {
  const prefix = (baseURL === undefined ? 'http://localhost:8080' : baseURL).replace(/\/$/, '');
  const PATH0 = '/v1/contents';
  const PATH1 = '/like';
  const GET = 'GET';
  const POST = 'POST';
  const DELETE = 'DELETE';

  return {
    contents: {
      _contentId: (val1: number) => {
        const prefix1 = `${PATH0}/${val1}`;

        return {
          like: {
            post: (option?: { config?: T | undefined } | undefined) =>
              fetch<void, BasicHeaders, Methods_a956kf['post']['status']>(prefix, `${prefix1}${PATH1}`, POST, option).send(),
            $post: (option?: { config?: T | undefined } | undefined) =>
              fetch<void, BasicHeaders, Methods_a956kf['post']['status']>(prefix, `${prefix1}${PATH1}`, POST, option).send().then(r => r.body),
            delete: (option?: { config?: T | undefined } | undefined) =>
              fetch<void, BasicHeaders, Methods_a956kf['delete']['status']>(prefix, `${prefix1}${PATH1}`, DELETE, option).send(),
            $delete: (option?: { config?: T | undefined } | undefined) =>
              fetch<void, BasicHeaders, Methods_a956kf['delete']['status']>(prefix, `${prefix1}${PATH1}`, DELETE, option).send().then(r => r.body),
            $path: () => `${prefix}${prefix1}${PATH1}`,
          },
        };
      },
      /**
       * 宿泊施設の一覧を id 昇順で返す。
       * @returns 成功
       */
      get: (option?: { config?: T | undefined } | undefined) =>
        fetch<Methods_1to6za8['get']['resBody'], BasicHeaders, Methods_1to6za8['get']['status']>(prefix, PATH0, GET, option).json(),
      /**
       * 宿泊施設の一覧を id 昇順で返す。
       * @returns 成功
       */
      $get: (option?: { config?: T | undefined } | undefined) =>
        fetch<Methods_1to6za8['get']['resBody'], BasicHeaders, Methods_1to6za8['get']['status']>(prefix, PATH0, GET, option).json().then(r => r.body),
      $path: () => `${prefix}${PATH0}`,
    },
  };
};

export type ApiInstance = ReturnType<typeof api>;
export default api;
