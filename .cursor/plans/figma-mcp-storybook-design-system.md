# Figma MCP + Storybook デザインシステム構築プラン

## 概要

現在のディレクトリ配下に `figma-design-system` ディレクトリを作成し、Figma MCP と Storybook MCP を活用したデザインシステムを構築します。

## アーキテクチャ

```mermaid
flowchart LR
    subgraph local["ローカル環境"]
        Cursor["Cursor IDE"]
        Storybook["Storybook MCP"]
        NextJS["Next.js App"]
    end

    subgraph external["外部サービス"]
        Figma["Figma MCP Server"]
    end

    Figma -->|"デザイントークン抽出"| Cursor
    Figma -->|"コンポーネント情報"| Cursor
    Cursor -->|"コード生成"| NextJS
    Cursor -->|"Storybook起動"| Storybook
```

---

## Phase 1: プロジェクトセットアップ

### 1.1 Next.js + Tailwind CSS プロジェクト作成

```bash
npx create-next-app@latest figma-design-system --typescript --tailwind --eslint --app --src-dir
cd figma-design-system
```

### 1.2 Storybook のインストールと MCP Addon 設定

```bash
npx storybook@latest init
npm install @storybook/addon-mcp
```

`.storybook/main.ts` に MCP Addon を追加

---

## Phase 2: MCP サーバー設定

### 2.1 ディレクトリ構成

```
figma-design-system/
├── .cursor/
│   └── mcp.json          # Figma + Storybook MCP設定
├── .storybook/
│   └── main.ts           # MCP Addon追加
```

### 2.2 .cursor/mcp.json の内容

```json
{
  "mcpServers": {
    "figma": {
      "type": "http",
      "url": "https://mcp.figma.com/mcp"
    },
    "storybook": {
      "type": "http",
      "url": "http://localhost:6006/mcp"
    }
  }
}
```

---

## Phase 3: デザイントークンの抽出

Figma の Simple Design System から以下を `src/app/globals.css` に抽出：

- カラーパレット（Primary, Secondary, Neutral など）
- タイポグラフィ（フォントサイズ、行間）
- スペーシング

Tailwind CSS v4 の CSS-first configuration 形式で記述。

---

## Phase 4: コンポーネント実装

以下のコンポーネントを Figma デザインを参照して実装：

| コンポーネント | ファイル                                                  |
| -------------- | --------------------------------------------------------- |
| Button         | `src/components/Button/Button.tsx` + `Button.stories.tsx` |
| Card           | `src/components/Card/Card.tsx` + `Card.stories.tsx`       |
| Avatar         | `src/components/Avatar/Avatar.tsx` + `Avatar.stories.tsx` |
| Header         | `src/components/Header/Header.tsx` + `Header.stories.tsx` |
| Footer         | `src/components/Footer/Footer.tsx` + `Footer.stories.tsx` |

---

## Phase 5: ページ実装

- `src/app/layout.tsx`: Header と Footer を配置した共通レイアウト
- `src/app/about/page.tsx`: Figma の About Page を参照して実装

---

## 実行手順

1. **プロジェクト作成**: `create-next-app` を実行
2. **Storybook 設定**: `init` + `addon-mcp` インストール
3. **MCP 設定ファイル作成**: `.cursor/mcp.json` を配置
4. **Cursor 再起動**: Figma 認証を完了
5. **Storybook 起動**: `npm run storybook` でローカルサーバー起動
6. **デザイントークン抽出**: Figma リンクを使ってプロンプト実行
7. **コンポーネント実装**: 各コンポーネントを段階的に作成
8. **ページ実装**: レイアウトと About ページを作成

---

## 注意事項

- Figma MCP の認証は Cursor 再起動後に求められます
- Storybook MCP を使うには `npm run storybook` でローカルサーバーを起動しておく必要があります
- 大きなページは一度に実装せず、セクション単位で分割して実装します
