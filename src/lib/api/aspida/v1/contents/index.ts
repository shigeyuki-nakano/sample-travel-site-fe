/* eslint-disable */
import type { DefineMethods } from 'aspida';
import type * as Types from '../../@types';

export type Methods = DefineMethods<{
  /** 宿泊施設の一覧を id 昇順で返す。 */
  get: {
    status: 200;
    /** 成功 */
    resBody: Types.ContentsListResponse;
  };
}>;
