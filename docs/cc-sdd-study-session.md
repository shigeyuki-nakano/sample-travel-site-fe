# cc-sdd 勉強会資料（フロントエンド編）
## Claude Code × Kiro によるスペック駆動開発（Spec-Driven Development）

> 対象: フロントエンド開発チーム
> 題材: `sample-travel-site-fe` — お気に入り登録・解除API連携の実装

---

## 目次

1. [cc-sdd とは何か](#1-cc-sdd-とは何か)
2. [環境構築](#2-環境構築)
3. [ワークフロー概観](#3-ワークフロー概観)
4. [対象プロジェクト・機能追加する内容の説明](#4-対象プロジェクト機能追加する内容の説明)
5. [Phase 1: 新機能のワークスペースを作成 `spec-init`](#5-phase-1-新機能のワークスペースを作成)
6. [Phase 2: 要件定義 `spec-requirements`](#6-phase-2-要件定義)
7. [Phase 3: 技術設計 `spec-design`](#7-phase-3-技術設計)
8. [Phase 4: タスク生成 `spec-tasks`](#8-phase-4-タスク生成)
9. [Phase 5: TDD 実装 `spec-impl`](#9-phase-5-tdd-実装)
10. [ハマりポイントと解決策](#10-ハマりポイントと解決策)
11. [まとめ](#11-まとめ)

---

## 1. cc-sdd とは何か

**cc-sdd**（Claude Code Spec-Driven Development）とは、Claude Code の **Kiro スキル群** を使って
「要件定義 → 設計 → タスク分解 → TDD実装 → 検証」のプロセスで進める国産の仕様書駆動開発ツールです。

> ※ スキルとは：Claudeに対して特定のタスクを実行するための手順や知識を追加する仕組み<br/>
> ※ Kiroとは：仕様駆動開発（Spec-driven development）ができるAI IDE

### 仕様書駆動開発とは

AI駆動で開発を進めたことがある方は、「思っていたものと違うものができてしまい手戻りした」なんて経験があると思います。<br/>
※ AIは指示文（プロンプト）に足りない情報があっても、行間を読んで成果物を出してしまうので、成果物が思っていたものと違ったなんてことは結構起こりやすい

仕様書駆動開発とは、開発より先にAIに仕様書を作成させることで、AIとの認識齟齬を最小限にできる開発手法です。

### 従来の AI ペアプログラミングとの違い

| 比較軸 | 従来の AI コーディング | cc-sdd                         |
|--------|----------------------|--------------------------------|
| 起点 | 「〇〇を実装して」 | 構造化された要件・設計ドキュメント              |
| 実装の根拠 | 口頭指示・コンテキスト | `requirements.md` / `design.md` |
| テスト | 後付けが多い | TDD（テスト先行）強制                   |
| 検証 | 人手確認 | `validate-impl` で自動トレース        |
| 再現性 | 低い（会話依存） | 高い（仕様書がmarkdownで残る）            |

### 仕様書の構成

```
.kiro/
  specs/
    {feature-name}/
      spec.json          ← 承認状態・メタデータ管理
      requirements.md    ← EARS 形式の要件定義
      design.md          ← アーキテクチャ・インターフェース設計
      tasks.md           ← 実装タスクリスト（チェックボックス形式）
      research.md        ← 調査ログ・設計判断の根拠
  steering/
    product.md           ← プロダクト概要（永続的プロジェクト知識）
    structure.md         ← ディレクトリ構成・命名規則
    tech.md              ← 技術スタック・規約
```

> **ポイント**: フロントエンドでも `steering/` を整備することで、Next.js App Router の規約や
> aspida の自動生成パターンが毎回正しく反映される。

---

## 2. 環境構築

実際にcc-sddをインストールし、利用できる状態にします。

以下コマンドを実行し、利用するモデルを選ぶだけでインストールできちゃいます<br/>
※ `--lang ja`を指定することで、生成される仕様書が全て日本語になります（ここ国産ツールの強みですね）
```bash
npx cc-sdd@latest --lang ja
```

---

## 3. ワークフロー概観

```
/kiro:spec-init {feature概要}
         ↓  新機能のワークスペースを作成
/kiro:spec-requirements {feature}
         ↓  要件をレビュー・承認
/kiro:spec-design {feature}
         ↓  設計をレビュー・承認
/kiro:spec-tasks {feature}
         ↓  タスクをレビュー・承認
/kiro:spec-impl {feature} {task-number}
         ↓  タスクを1つずつ TDD で実装
```

> **BE編との違い**: 今回のFE編では `steering` と `validate-impl` は省略し、
> 既存の小規模プロジェクトに機能を追加するミニマル構成で進めました。

---

## 4. 対象プロジェクト・機能追加する内容の説明

### サービス概要 — TravelStay

Airbnb をモチーフにした **宿泊施設検索サイト** です。
以下のリポジトリで構成されています。
* フロントエンド（[sample-travel-site-fe](https://github.com/shigeyuki-nakano/sample-travel-site-fe)）
* バックエンド（[sample-travel-site-be](https://github.com/shigeyuki-nakano/sample-travel-site-be)）

```
[ブラウザ]
   ↓ HTTP
[sample-travel-site-fe]   Next.js 15 (App Router) / React 19 / TypeScript / Tailwind CSS
   ↓ REST API
[sample-travel-site-be]   Java 17 / Spring Boot 4 / MyBatis / H2 (in-memory)
```

### フロントエンド（`sample-travel-site-fe`）

| 要素 | 内容 |
|------|------|
| フレームワーク | Next.js 15（App Router）/ React 19 / TypeScript |
| スタイリング | Tailwind CSS（Airbnb 風カラートークン） |
| API クライアント | aspida（BE の OpenAPI スキーマから型を自動生成） |
| テスト | Vitest + @testing-library/react（本勉強会で導入） |

**既存の構成**

```
src/
  app/                        ← Next.js App Router
    page.tsx                  ← トップページ
  components/
    home/
      ListingCard.tsx         ← 宿泊施設カード（ハートボタン含む）
      ListingGrid.tsx         ← サーバーコンポーネント（一覧取得）
  lib/api/
    aspida/                   ← openapi2aspida による自動生成
      @types/index.ts
      v1/contents/index.ts
      $api.ts
    client/
      aspidaClient.ts         ← aspida インスタンス生成
      contents.ts             ← contents API ラッパー
```

### 今回の題材 — お気に入り登録・解除 API 連携

BE 側には既にお気に入り登録・解除 API が実装済み（BE編勉強会の成果物）。
今回は FE 側で以下を実現します。

| メソッド | パス | 説明 |
|---------|------|------|
| `POST` | `/v1/contents/{contentId}/like` | お気に入り登録 |
| `DELETE` | `/v1/contents/{contentId}/like` | お気に入り解除 |

**現状の問題点**

`ListingCard.tsx` のハートボタンは `useState` でローカルステートを更新するだけで、
バックエンドに永続化されていません。

```tsx
// 改修前: APIを叩いていない
const [isFav, setIsFav] = useState(listing.isFavorite);

<button onClick={() => setIsFav(prev => !prev)}>
  <HeartIcon filled={isFav} />
</button>
```

**ゴール**

- ハートボタンのクリックで API を呼び出し、お気に入り状態を永続化する
- 楽観的UI更新で操作のレスポンシブ性を確保する
- エラー時のロールバックとユーザー通知を実装する

---

## 5. Phase 1: 新機能のワークスペースを作成

### スラッシュコマンド

```
/kiro:spec-init "お気に入り登録・解除APIを叩く様改修する"
```

### 何をするのか

`/kiro:spec-init` は機能概要テキストを受け取り、以下を生成します。

- 機能名の自動生成（例: `favorite-api-integration`）
- `.kiro/specs/favorite-api-integration/` ディレクトリ作成
- `spec.json`（承認状態メタデータ）の初期化
- `requirements.md` に概要のみ記載

```json
{
  "feature_name": "favorite-api-integration",
  "language": "ja",
  "phase": "initialized",
  "approvals": {
    "requirements": { "generated": false, "approved": false },
    "design":       { "generated": false, "approved": false },
    "tasks":        { "generated": false, "approved": false }
  }
}
```

## 6. Phase 2: 要件定義

### スラッシュコマンド

```
/kiro:spec-requirements favorite-api-integration
```

### 事前準備: OAS の読み込み

要件定義の前に、BE 側の OpenAPI 定義を Claude に読み込ませました。

```
以下のOASを読み込んでください
http://localhost:8080/v3/api-docs
```

これにより、Claude は正確なエンドポイント、ステータスコード、レスポンススキーマを理解した状態で要件を生成できます。

### 出力: `requirements.md`（抜粋）

EARS（Easy Approach to Requirements Syntax）形式で 5 つの要件が生成されました。

```markdown
### 要件 1: APIによるお気に入り登録
**目的:** ユーザーとして、お気に入り登録がバックエンドAPIを通じて永続化されることで、
セッションを跨いでもお気に入りが保持されるようにしたい。

#### 受け入れ基準
1. When お気に入り未登録のリスティングカードでユーザーがハートボタンをクリックした場合,
   the フロントエンド shall バックエンドAPIに `POST /v1/contents/{contentId}/like` リクエストを送信する。
2. When APIが201を返した場合,
   the フロントエンド shall ハートアイコンを塗りつぶし（お気に入り済み）状態に更新する。
3. If APIが409（既にお気に入り登録済み）を返した場合,
   the フロントエンド shall ユーザーにエラーを表示せずにハートアイコンを塗りつぶし状態に更新する。
```

### EARS 形式の読み方

| キーワード | 意味 | 例 |
|-----------|------|----|
| `When ... shall` | 事象駆動 | ユーザー操作・API応答時の振る舞い |
| `If ... shall` | 条件駆動（エラー系） | 異常系やエラー時の振る舞い |
| `While ... shall` | 状態駆動 | 処理中など特定状態での振る舞い |
| `The ... shall` | ユビキタス | 常に成立する制約 |

### 生成された要件一覧

| 要件ID | 概要 |
|-------|------|
| 1.1-1.5 | お気に入り登録 API の挙動（成功/409/404/ネットワークエラー） |
| 2.1-2.4 | お気に入り解除 API の挙動（成功/404/ネットワークエラー） |
| 3.1-3.3 | aspida 型定義とクライアントメソッド生成 |
| 4.1-4.3 | 楽観的UI更新・重複クリック防止・ロールバック |
| 5.1 | 初期お気に入り状態の API からの反映 |

### 要件番号の重要性

**全要件に数値 ID を付与すること** が必須です。
後続の `tasks.md` でトレーサビリティ（`_Requirements: 1.1, 1.3_`）を確保するために使われます。

---

## 7. Phase 3: 技術設計

### スラッシュコマンド

```
/kiro:spec-design favorite-api-integration -y
```

> `-y` フラグで前フェーズ（requirements）を自動承認して次に進めます。

### 出力: `design.md`（アーキテクチャ境界マップ抜粋）

```mermaid
graph TB
    subgraph Browser
        ListingCard[ListingCard]
        useFavorite[useFavorite Hook]
        ListingCard --> useFavorite
    end

    subgraph APIClient
        aspidaClient[aspidaClient]
        likesClient[likes.ts]
        useFavorite --> likesClient
        likesClient --> aspidaClient
    end

    subgraph Backend
        LikeAPI[POST DELETE v1 contents contentId like]
    end

    aspidaClient --> LikeAPI
```

### 設計上の主要判断

| 判断 | 選択 | 根拠 |
|------|------|------|
| API呼び出し場所 | クライアントサイド直接呼び出し | 既存の `aspidaClient.ts` パターン継承、楽観的更新との親和性 |
| ロジック配置 | カスタムフック `useFavorite` に分離 | 楽観的更新・ローディング・エラーハンドリングの複合ロジックを一元管理 |
| 型定義 | aspida 自動生成 | `npm run gen` で OpenAPI から型を再生成するだけで済む |

### 設計されたコンポーネント

| コンポーネント | レイヤー | 目的 |
|--------------|---------|------|
| aspida生成ファイル | API / Types | `npm run gen` で自動生成されるlike APIの型 |
| `likes.ts` | API / Client | like APIのaspidaクライアントラッパー |
| `useFavorite` | UI / Hook | 状態管理・楽観的更新・API呼び出し・エラーハンドリング |
| `ListingCard`（既存修正） | UI / Component | ハートボタンのレンダリングとフック統合 |

### `research.md` の役割

`spec-design` 実行時に `research.md` も併せて生成されます。
ここには **設計判断に至るまでの調査ログ・代替案・トレードオフ** が記録されます。

```markdown
### 決定: カスタムフックによるお気に入りロジックの分離
- **代替案**:
  1. `ListingCard` 内にインライン記述
  2. カスタムフック `useFavorite` に分離
- **選択**: カスタムフック `useFavorite`
- **根拠**: 楽観的更新、ローディング状態、エラーハンドリングのロジックが複合的で、
  コンポーネントの責務を超える。テスタビリティも向上する
```

> **ポイント**: `design.md` は「何をどう作るか」、`research.md` は「なぜそう決めたか」を分離する。
> 後から設計変更の意図を追跡できる。

---

## 8. Phase 4: タスク生成

### スラッシュコマンド

```
/kiro:spec-tasks favorite-api-integration -y
```

### 出力: `tasks.md`（抜粋）

```markdown
- [ ] 1. aspida APIクライアントの再生成とlikeエンドポイント用ラッパー関数の作成
- [ ] 1.1 aspida型定義の再生成
  - バックエンドが起動している状態で `npm run gen` を実行し、型定義を自動生成する
  - _Requirements: 3.1_
- [ ] 1.2 お気に入り登録・解除APIのラッパー関数を作成する
  - _Requirements: 3.2, 3.3_

- [ ] 2. お気に入り状態管理フックの実装
- [ ] 2.1 楽観的UI更新と基本的なお気に入りトグル機能を実装する
  - _Requirements: 1.1, 2.1, 4.1, 4.2_
- [ ] 2.2 APIエラー時のロールバックとエラーハンドリングを実装する
  - _Requirements: 1.2, 1.3, 1.4, 1.5, 2.2, 2.3, 2.4, 4.3_

- [ ] 3. ListingCardコンポーネントへのフック統合
- [ ] 3.1 ListingCardのお気に入り状態管理をカスタムフックに置換する
  - _Requirements: 5.1_
- [ ] 3.2 ローディング中の操作無効化とエラー通知の表示を実装する
  - _Requirements: 1.4, 1.5, 2.4, 4.2_
```

### タスク設計のルール

| ルール | 内容 |
|--------|------|
| 最大2階層 | メジャータスク + サブタスク（深いネストなし） |
| `_Requirements: X.X_` | サブタスクレベルで要件 ID を明示 |
| 依存関係の明示 | Task 1 → 2 → 3 の順序で依存が明確 |
| レイヤー順 | API層 → ロジック層（フック）→ UI統合 |

### 今回のタスク構成

- **3メジャータスク / 6サブタスク**
- **全16要件をサブタスクにマッピング済み**
- 依存関係: `1 → 2 → 3`（API基盤 → フック → UI統合）

---

## 9. Phase 5: TDD 実装

### スラッシュコマンド（タスク番号を指定）

```bash
/kiro:spec-impl favorite-api-integration 1   # Task 1 を実行
/kiro:spec-impl favorite-api-integration 2   # Task 2 を実行
/kiro:spec-impl favorite-api-integration 3   # Task 3 を実行
```

> **推奨**: コンテキスト肥大化を防ぐため、タスクごとにコンテキストをクリアする。

### TDD サイクル

各タスクは以下のサイクルで実行されます。

```
RED   → テストを先に書く（コードがないので当然 FAIL）
GREEN → テストを通す最小限のコードを書く
REFACTOR → コードを整理する
VERIFY → 全テストスイートを実行してリグレッションがないことを確認
MARK COMPLETE → tasks.md の [x] に更新
```

### Task 1: aspida 型再生成とラッパー関数

**1.1 `npm run gen` 実行** — OpenAPI 定義から自動生成

```bash
$ npm run gen
src/lib/api/aspida/$api.ts was built successfully.
src/lib/api/aspida/v1/$api.ts was built successfully.
src/lib/api/aspida/v1/contents/$api.ts was built successfully.
```

生成されたパス: `src/lib/api/aspida/v1/contents/_contentId@number/like/index.ts`

```typescript
// 自動生成された Methods 定義
export type Methods = DefineMethods<{
  post: { status: 201 };
  delete: { status: 204 };
}>;
```

**1.2 ラッパー関数実装** — 既存の `contents.ts` パターンを踏襲

```typescript
// src/lib/api/client/likes.ts
import { client } from "@/lib/api/client/aspidaClient";

export const postLike = async (contentId: number) => {
    const res = await client.v1.contents._contentId(contentId).like.post()
    if (res.status !== 201) {
        throw new Error(`Failed to post like: ${res.status}`);
    }
}

export const deleteLike = async (contentId: number) => {
    const res = await client.v1.contents._contentId(contentId).like.delete()
    if (res.status !== 204) {
        throw new Error(`Failed to delete like: ${res.status}`);
    }
}
```

### Task 2: useFavorite フック（TDD）

FEには既存のテストフレームワークがなかったため、**まず Vitest を導入** しました。

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom
npm install --save-dev @vitejs/plugin-react
```

`vitest.config.ts` を作成し、`jsdom` 環境 + React プラグインを設定。

**RED フェーズ — テスト先行（11件）**

```typescript
// src/hooks/useFavorite.test.ts
it('未登録状態からトグルすると即座にisFavがtrueになり、postLikeが呼ばれる', async () => {
  mockPostLike.mockResolvedValue(undefined)
  const { result } = renderHook(() => useFavorite(1, false))

  await act(async () => {
    await result.current.toggleFavorite()
  })

  expect(result.current.isFav).toBe(true)
  expect(mockPostLike).toHaveBeenCalledWith(1)
})

it('POST 409（既に登録済み）の場合、isFavをtrueのまま維持しエラーを表示しない', async () => {
  mockPostLike.mockRejectedValue(new Error('Failed to post like: 409'))
  const { result } = renderHook(() => useFavorite(1, false))

  await act(async () => {
    await result.current.toggleFavorite()
  })

  expect(result.current.isFav).toBe(true) // 楽観的更新を維持
  expect(result.current.error).toBeNull()
})
```

**GREEN フェーズ — 実装**

```typescript
// src/hooks/useFavorite.ts
export function useFavorite(contentId: number, initialFavorite: boolean): UseFavoriteResult {
  const [isFav, setIsFav] = useState(initialFavorite);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleFavorite = useCallback(async () => {
    if (isLoading) return;  // 重複クリック防止

    const previousFav = isFav;
    const willFavorite = !isFav;

    setError(null);
    setIsFav(willFavorite);  // 楽観的更新
    setIsLoading(true);

    try {
      if (willFavorite) {
        await postLike(contentId);
      } else {
        await deleteLike(contentId);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);

      if (willFavorite && message.includes("409")) {
        // 既に登録済み: 状態維持・エラー非表示
      } else if (!willFavorite && message.includes("404")) {
        // お気に入り不在: 状態維持・エラー非表示
      } else {
        setIsFav(previousFav);  // ロールバック
        setError(message);
      }
    } finally {
      setIsLoading(false);
    }
  }, [contentId, isFav, isLoading]);

  return { isFav, isLoading, error, toggleFavorite };
}
```

### Task 3: ListingCard への統合

**RED フェーズ — 統合テスト（6件）**

```tsx
it('API処理中はハートボタンが無効化される', async () => {
  let resolvePost: () => void
  mockPostLike.mockImplementation(() => new Promise<void>(r => { resolvePost = r }))

  render(<ListingCard listing={{ ...baseListing, isFavorite: false }} />)

  const button = screen.getByRole('button', { name: 'お気に入りに追加' })
  fireEvent.click(button)

  await waitFor(() => {
    const btn = screen.getByRole('button', { name: /お気に入り/ })
    expect(btn).toHaveProperty('disabled', true)
  })
})
```

**GREEN フェーズ — ListingCard 修正**

```tsx
// 改修後
const { isFav, isLoading, error, toggleFavorite } = useFavorite(listing.id, listing.isFavorite);

<button
  onClick={(e) => { e.preventDefault(); toggleFavorite(); }}
  disabled={isLoading}
  className="... disabled:opacity-50 disabled:pointer-events-none"
  aria-label={isFav ? "お気に入りから削除" : "お気に入りに追加"}
>
  <HeartIcon filled={isFav} />
</button>

{error && (
  <div role="alert" className="text-red-500 text-xs mb-1">
    {error}
  </div>
)}
```

### テスト一覧

| テストファイル | 種別 | 手法 | テスト数 |
|---|---|---|---|
| `useFavorite.test.ts` | Hook 単体 | `renderHook` + `vi.mock` | 11 |
| `ListingCard.test.tsx` | Component 統合 | `render` + `@testing-library/react` | 6 |
| **合計** | | | **17** |

```
 ✓ src/hooks/useFavorite.test.ts (11 tests)
 ✓ src/components/home/ListingCard.test.tsx (6 tests)

 Test Files  2 passed (2)
      Tests  17 passed (17)
```

---

## 10. ハマりポイントと解決策

実際のセッションで遭遇した問題を共有します。

### ① `WebFetch` が HTTP を強制的に HTTPS に変換してしまう

**問題**: OAS を取得するために `WebFetch` ツールで `http://localhost:8080/v3/api-docs` を読み込もうとしたが、
Claude Code の `WebFetch` は HTTP を自動的に HTTPS に昇格させるため、`localhost` への接続が失敗する。

```
Error: Invalid URL
```

**解決**: `Bash` ツール経由で `curl` を使用する。

```bash
curl -s http://localhost:8080/v3/api-docs
```

> **教訓**: localhost やプライベートネットワークの API を読む場合は `curl` を使う。
> `WebFetch` は公開 HTTPS エンドポイント向け。

---

### ② `language` の初期値が `en` になっている

**問題**: `spec-init` で生成された `spec.json` は `language: "en"` になっており、
`spec-requirements` を実行したら英語で要件が生成されてしまった。

**解決**: `spec.json` の `language` を `ja` に書き換えてから再度 `spec-requirements` を実行。
生成済みの `requirements.md` も日本語に翻訳するよう指示する。

```json
{
  "language": "ja"
}
```

> **教訓**: `spec-init` 直後に `language` を確認する。
> `cc-sdd` 実行時に `--lang ja` を指定していても、テンプレートの初期値に引きずられるケースがある。

---

### ③ テストフレームワークが未導入

**問題**: `spec-impl` の TDD フェーズでテストを書こうとしたが、FE プロジェクトに Jest/Vitest が入っていなかった。

**解決**: タスク 2 の着手前に Vitest + @testing-library/react を導入。

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom @vitejs/plugin-react
```

`vitest.config.ts` に `jsdom` 環境と React プラグインを設定:

```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
```

> **教訓**: BE と異なり、FE プロジェクトは初期状態でテストフレームワークが入っていないことが多い。
> 可能であれば `steering/tech.md` に「テストフレームワークは Vitest を使う」と記載しておくと、
> 次回以降の `spec-design` フェーズで自動考慮される。

---

### ④ JSX が Vitest で変換されない

**問題**: 最初は `@vitejs/plugin-react` なしで Vitest を起動したため、`*.tsx` ファイルが解析できずエラーになった。

```
Parse error on line 27: render(<ListingCard listing={...} />)
```

**解決**: `@vitejs/plugin-react` を追加し、`vitest.config.ts` の `plugins` に登録。

---

### ⑤ 楽観的更新 + エラーコード判別ロジック

**問題**: POST 404 と DELETE 404 は同じ HTTP ステータスだが、UI の挙動を分ける必要がある。

| 操作 | ステータス | 意味 | UI挙動 |
|------|----------|------|--------|
| POST | 404 | コンテンツ不在 | エラー表示 + ロールバック |
| DELETE | 404 | お気に入り不在 | 静的処理（状態維持） |
| POST | 409 | 既に登録済み | 静的処理（状態維持） |

**解決**: `willFavorite`（操作方向）と `message`（エラー種別）の組み合わせで分岐。

```typescript
if (willFavorite && message.includes("409")) {
  // 既に登録済み: 状態維持
} else if (!willFavorite && message.includes("404")) {
  // お気に入り不在: 状態維持
} else {
  setIsFav(previousFav);  // その他: ロールバック
  setError(message);
}
```

> **教訓**: 楽観的更新を採用する場合、「成功扱いしてよいエラー」と「ロールバックすべきエラー」の区別を
> 設計フェーズで明確にしておく。

---

## 11. まとめ

### cc-sdd がもたらす価値

```
ドキュメントが残る
  → 要件・設計・タスクが .kiro/specs/ に永続化される
  → 「なぜこう実装したか」が research.md で追跡できる

TDD が強制される
  → テスト先行で書くことで、フックのインターフェースが自然と整理される
  → 17テスト / 0失敗の状態で機能完成

要件トレーサビリティが明確になる
  → 各タスクに _Requirements: 1.1, 2.3_ として紐付け
  → 実装漏れがあれば tasks.md から即座に判明

実装粒度が適切に保たれる
  → タスクを1つずつ実行するルールがコンテキスト肥大化を防ぐ
```

### 今回の数字

| 指標 | 値 |
|---|---|
| 実装フェーズ数 | 3タスク（6サブタスク）|
| 新規実装ファイル数 | 3ファイル（`likes.ts`, `useFavorite.ts`, `vitest.config.ts`）|
| 既存修正ファイル数 | 1ファイル（`ListingCard.tsx`）|
| 自動生成ファイル数 | 2ファイル（aspida `like` 関連）|
| 新規テスト数 | 17テスト |
| 要件カバレッジ | 16/16（100%）|
| リグレッション | 0件 |

### フロントエンド特有の学び

1. **`npm run gen` で API 型を再生成するだけ**
   OpenAPI スキーマ駆動の強み。手動で型を書かないから、BE の API 変更にも追随しやすい。

2. **カスタムフックへのロジック分離が TDD と相性抜群**
   `useFavorite` を先に定義することで、コンポーネントは薄くなり、テストが書きやすい。

3. **Server Component と Client Component の境界**
   `ListingGrid`（Server）でデータ取得、`ListingCard`（Client）で対話処理、という Next.js App Router の原則を
   設計フェーズで明示しておくと実装時に迷わない。

### チームへの推奨プラクティス

1. **フェーズ間にチームレビューを挟む**
   `approved: false` の状態でレビューを行い、合意してから次フェーズへ。

2. **`spec-impl` は1タスクずつ、コンテキストをクリアして実行**
   長いコンテキストはモデルのパフォーマンスを下げる。

3. **`steering/` ファイルをプロジェクト固有の知識として育てる**
   FE 編では `steering/` を省略したが、本来は `tech.md` に「aspida で型自動生成」「Vitest でテスト」などを
   記載しておくとさらに精度が上がる。

4. **テストフレームワーク未導入プロジェクトでは先に導入を済ませる**
   `spec-design` で「Vitest を使う」と決めたら、`spec-impl` の TDD フェーズ前に `npm install` を済ませる。

5. **OAS の読み込みは要件定義前に済ませる**
   `curl` で OAS を取得して Claude に読み込ませることで、エンドポイント・ステータスコードの齟齬を防げる。

---

## 参考: 今回の実装で作成/修正したファイル一覧

### 最終成果物例

※流したプロンプトごとにcommitしてあるため、どんなプロンプトを打ったかはcommit履歴の確認をお願いします
* cc-sddドキュメント：https://github.com/shigeyuki-nakano/common-task-document/pull/5
* 実装：https://github.com/shigeyuki-nakano/sample-travel-site-fe/pull/2

### プロダクションコード

```
src/
  hooks/
    useFavorite.ts                         ← Task 2（新規）
  lib/api/
    aspida/v1/contents/_contentId@number/like/
      index.ts                              ← Task 1.1（自動生成）
    aspida/$api.ts                          ← Task 1.1（自動生成・更新）
    aspida/v1/$api.ts                       ← Task 1.1（自動生成・更新）
    client/
      likes.ts                              ← Task 1.2（新規）
  components/home/
    ListingCard.tsx                         ← Task 3（修正）
```

### テストコード

```
src/
  hooks/
    useFavorite.test.ts                     ← Task 2
  components/home/
    ListingCard.test.tsx                    ← Task 3
```

### 設定ファイル

```
vitest.config.ts                            ← Task 2 前提
package.json                                ← devDependencies 追加
```

### スペックファイル

```
.kiro/specs/favorite-api-integration/
  spec.json          ← 承認状態メタデータ
  requirements.md    ← 5要件（16受け入れ基準）
  design.md          ← アーキテクチャ・コンポーネント設計
  research.md        ← 設計判断の根拠
  tasks.md           ← 3メジャータスク / 6サブタスク
```
