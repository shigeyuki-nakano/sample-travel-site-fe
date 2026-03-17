export default function Footer() {
  return (
    <footer className="bg-airbnb-light border-t border-airbnb-border mt-12">
      <div className="max-w-screen-xl mx-auto px-6 py-8">
        {/* Top links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-airbnb-border">
          <div>
            <h3 className="font-semibold text-sm mb-4">サポート</h3>
            <ul className="space-y-3 text-sm text-airbnb-gray">
              <li><a href="#" className="hover:underline">ヘルプセンター</a></li>
              <li><a href="#" className="hover:underline">AirCoverサポート</a></li>
              <li><a href="#" className="hover:underline">差別の防止</a></li>
              <li><a href="#" className="hover:underline">障がいのあるゲストのサポート</a></li>
              <li><a href="#" className="hover:underline">キャンセルオプション</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-4">コミュニティ</h3>
            <ul className="space-y-3 text-sm text-airbnb-gray">
              <li><a href="#" className="hover:underline">TravelStayについて</a></li>
              <li><a href="#" className="hover:underline">ニュースルーム</a></li>
              <li><a href="#" className="hover:underline">新機能</a></li>
              <li><a href="#" className="hover:underline">採用情報</a></li>
              <li><a href="#" className="hover:underline">投資家向け情報</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-4">ホスト</h3>
            <ul className="space-y-3 text-sm text-airbnb-gray">
              <li><a href="#" className="hover:underline">ホストになる</a></li>
              <li><a href="#" className="hover:underline">AirCover（ホスト向け）</a></li>
              <li><a href="#" className="hover:underline">ホストリソース</a></li>
              <li><a href="#" className="hover:underline">コミュニティフォーラム</a></li>
              <li><a href="#" className="hover:underline">ホスト向け責任ある旅行</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-airbnb-gray">
          <p>© 2025 TravelStay, Inc. · プライバシーポリシー · 利用規約 · サイトマップ</p>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 hover:underline">
              <svg viewBox="0 0 16 16" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M8 0C3.582 0 0 3.582 0 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8zm0 14.5A6.5 6.5 0 1 1 8 1.5a6.5 6.5 0 0 1 0 13zm-.75-9.25h1.5v5h-1.5v-5zm0-2h1.5v1.5h-1.5V3.25z" />
              </svg>
              日本語
            </button>
            <span>¥ JPY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
