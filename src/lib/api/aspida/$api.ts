import type { AspidaClient, BasicHeaders } from 'aspida';
import type { Methods as Methods_1os56rm } from './v1/contents';
import type { Methods as Methods_480al5 } from './v1/contents/_contentId@number/like';

const api = <T>({ baseURL, fetch }: AspidaClient<T>) => {
  const prefix = (baseURL === undefined ? 'http://localhost:8080' : baseURL).replace(/\/$/, '');
  const PATH0 = '/v1/contents';
  const PATH1 = '/like';
  const GET = 'GET';
  const POST = 'POST';
  const DELETE = 'DELETE';

  return {
    v1: {
      contents: {
        _contentId: (val2: number) => {
          const prefix2 = `${PATH0}/${val2}`;

          return {
            like: {
              post: (option?: { config?: T | undefined } | undefined) =>
                fetch<void, BasicHeaders, Methods_480al5['post']['status']>(prefix, `${prefix2}${PATH1}`, POST, option).send(),
              $post: (option?: { config?: T | undefined } | undefined) =>
                fetch<void, BasicHeaders, Methods_480al5['post']['status']>(prefix, `${prefix2}${PATH1}`, POST, option).send().then(r => r.body),
              delete: (option?: { config?: T | undefined } | undefined) =>
                fetch<void, BasicHeaders, Methods_480al5['delete']['status']>(prefix, `${prefix2}${PATH1}`, DELETE, option).send(),
              $delete: (option?: { config?: T | undefined } | undefined) =>
                fetch<void, BasicHeaders, Methods_480al5['delete']['status']>(prefix, `${prefix2}${PATH1}`, DELETE, option).send().then(r => r.body),
              $path: () => `${prefix}${prefix2}${PATH1}`,
            },
          };
        },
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
