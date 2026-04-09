import type { AspidaClient, BasicHeaders } from 'aspida';
import type { Methods as Methods_by08hd } from '.';
import type { Methods as Methods_qmm43k } from './_contentId@number/like';

const api = <T>({ baseURL, fetch }: AspidaClient<T>) => {
  const prefix = (baseURL === undefined ? 'http://localhost:8080' : baseURL).replace(/\/$/, '');
  const PATH0 = '/v1/contents';
  const PATH1 = '/like';
  const GET = 'GET';
  const POST = 'POST';
  const DELETE = 'DELETE';

  return {
    _contentId: (val0: number) => {
      const prefix0 = `${PATH0}/${val0}`;

      return {
        like: {
          post: (option?: { config?: T | undefined } | undefined) =>
            fetch<void, BasicHeaders, Methods_qmm43k['post']['status']>(prefix, `${prefix0}${PATH1}`, POST, option).send(),
          $post: (option?: { config?: T | undefined } | undefined) =>
            fetch<void, BasicHeaders, Methods_qmm43k['post']['status']>(prefix, `${prefix0}${PATH1}`, POST, option).send().then(r => r.body),
          delete: (option?: { config?: T | undefined } | undefined) =>
            fetch<void, BasicHeaders, Methods_qmm43k['delete']['status']>(prefix, `${prefix0}${PATH1}`, DELETE, option).send(),
          $delete: (option?: { config?: T | undefined } | undefined) =>
            fetch<void, BasicHeaders, Methods_qmm43k['delete']['status']>(prefix, `${prefix0}${PATH1}`, DELETE, option).send().then(r => r.body),
          $path: () => `${prefix}${prefix0}${PATH1}`,
        },
      };
    },
    /**
     * 宿泊施設の一覧を id 昇順で返す。
     * @returns 成功
     */
    get: (option?: { config?: T | undefined } | undefined) =>
      fetch<Methods_by08hd['get']['resBody'], BasicHeaders, Methods_by08hd['get']['status']>(prefix, PATH0, GET, option).json(),
    /**
     * 宿泊施設の一覧を id 昇順で返す。
     * @returns 成功
     */
    $get: (option?: { config?: T | undefined } | undefined) =>
      fetch<Methods_by08hd['get']['resBody'], BasicHeaders, Methods_by08hd['get']['status']>(prefix, PATH0, GET, option).json().then(r => r.body),
    $path: () => `${prefix}${PATH0}`,
  };
};

export type ApiInstance = ReturnType<typeof api>;
export default api;
