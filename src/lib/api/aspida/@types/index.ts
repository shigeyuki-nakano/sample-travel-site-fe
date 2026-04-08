/* eslint-disable */
export type ErrorResponse = {
  /** エラー種別（例: CONTENT_NOT_FOUND） */
  type: string;
  /** エラーメッセージ */
  message: string;
}

export type ContentResponse = {
  /** コンテンツID */
  id: number;
  /** タイトル */
  title: string;
  /** 都道府県名と国名を組み合わせた場所（例：沖縄県、日本） */
  location: string;
  /** 最寄り地点からの距離 */
  distance: string;
  /** M月D日〜D日 形式の予約可能期間（例：3月20日〜25日） */
  dates: string;
  /** 1泊の料金（円） */
  price: number;
  /** レビューの平均評価（小数第2位まで）。レビューなしの場合は null */
  rating: number;
  /** レビュー件数 */
  reviewCount: number;
  /** ログインユーザーがお気に入り登録済みかどうか */
  isFavorite: boolean;
  /** コンテンツ画像の URL リスト（sort_order 昇順） */
  images: string[];
  /** 平均評価が 4.9 以上かつレビュー件数が 1 件以上の場合 true */
  isGuestFavorite: boolean;
}

export type ContentsListResponse = {
  contents: ContentResponse[];
}
