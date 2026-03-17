"use client";

export default function SearchBar() {
  return (
    <div className="flex items-center border border-airbnb-border rounded-full shadow-sm hover:shadow-md transition-shadow text-sm">
      <button className="flex-1 px-4 py-2 text-left rounded-full hover:bg-airbnb-light transition-colors">
        <span className="block text-xs font-semibold text-airbnb-dark">どこへ</span>
        <span className="text-airbnb-gray">目的地を検索</span>
      </button>

      <div className="w-px h-8 bg-airbnb-border" />

      <button className="flex-1 px-4 py-2 text-left hover:bg-airbnb-light transition-colors">
        <span className="block text-xs font-semibold text-airbnb-dark">チェックイン</span>
        <span className="text-airbnb-gray">日程を追加</span>
      </button>

      <div className="w-px h-8 bg-airbnb-border" />

      <button className="flex-1 px-4 py-2 text-left hover:bg-airbnb-light transition-colors">
        <span className="block text-xs font-semibold text-airbnb-dark">チェックアウト</span>
        <span className="text-airbnb-gray">日程を追加</span>
      </button>

      <div className="w-px h-8 bg-airbnb-border" />

      <button className="flex-1 px-4 py-2 text-left hover:bg-airbnb-light transition-colors">
        <span className="block text-xs font-semibold text-airbnb-dark">旅行者</span>
        <span className="text-airbnb-gray">ゲストを追加</span>
      </button>

      {/* Search icon button */}
      <button className="m-1 p-3 bg-airbnb-red text-white rounded-full hover:bg-red-500 transition-colors flex-shrink-0">
        <svg viewBox="0 0 32 32" className="w-4 h-4 fill-current" aria-label="検索">
          <path d="M13 0C5.82 0 0 5.82 0 13s5.82 13 13 13c3.027 0 5.808-1.044 8-2.77L27.586 30 30 27.586l-6.77-6.77A13 13 0 0 0 26 13C26 5.82 20.18 0 13 0zm0 2c6.075 0 11 4.925 11 11S19.075 24 13 24 2 19.075 2 13 6.925 2 13 2z" />
        </svg>
      </button>
    </div>
  );
}
