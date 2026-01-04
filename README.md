# Learn Figma MCP Design System

Figma MCP と Storybook MCP を活用したデザインシステム構築の学習用リポジトリです。

> 🤖 **Vibe Coding**: このプロジェクトは [Cursor](https://cursor.com/) + Claude を使用した AI コーディング（Vibe Coding）で作成されました。

## 概要

このプロジェクトは、Figma のデザインファイルから MCP（Model Context Protocol）を通じてデザイントークンを抽出し、Next.js + Tailwind CSS のデザインシステムとして実装する学習・サンプル用リポジトリです。

## 参考記事

このリポジトリは以下のブログ記事を参考に構築しました：

- [Figma MCP を使用して AI コーディングエージェントにデザインシステムを提供する](https://azukiazusa.dev/blog/using-figma-mcp-to-provide-design-system-for-ai-coding-agents/) - azukiazusa.dev

## アーキテクチャ

```
┌─────────────────────────────────────────────────────────────────┐
│                        ローカル環境                              │
│  ┌───────────────┐    ┌─────────────────┐    ┌──────────────┐  │
│  │  Cursor IDE   │◄──►│  Storybook MCP  │◄──►│  Next.js App │  │
│  │  (Claude AI)  │    │  localhost:6006 │    │  + Tailwind  │  │
│  └───────┬───────┘    └─────────────────┘    └──────────────┘  │
│          │                                                      │
└──────────┼──────────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────┐
│   Figma MCP Server  │  デザイントークン抽出
│   (外部サービス)     │  コンポーネント情報取得
└─────────────────────┘
```

### MCP 連携の流れ

1. **Figma MCP**: Figma のデザインファイルからカラー、タイポグラフィ等のデザイントークンを抽出
2. **Storybook MCP**: 実装済みコンポーネントの情報を AI に提供し、一貫性のあるコード生成を支援

## 技術スタック

| カテゴリ               | 技術                                     |
| ---------------------- | ---------------------------------------- |
| フレームワーク         | Next.js 16 (App Router)                  |
| UI                     | React 19                                 |
| スタイリング           | Tailwind CSS 4 (CSS-first configuration) |
| コンポーネントカタログ | Storybook 10                             |
| MCP 連携               | Figma MCP, @storybook/addon-mcp          |

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバー起動
npm run dev

# Storybook 起動
npm run storybook
```

## MCP 設定

`.cursor/mcp.json` で Figma MCP と Storybook MCP を設定しています：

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

## ディレクトリ構成

```
figma-design-system/
├── .cursor/
│   ├── mcp.json              # MCP 設定
│   └── plans/
│       └── figma-mcp-storybook-design-system.md  # 構築プラン
├── .storybook/
│   ├── main.ts               # Storybook 設定
│   └── preview.ts
├── src/
│   ├── app/
│   │   ├── globals.css       # デザイントークン（Tailwind CSS v4）
│   │   ├── layout.tsx        # 共通レイアウト
│   │   ├── page.tsx          # トップページ
│   │   └── about/
│   │       └── page.tsx      # About ページ
│   └── components/
│       ├── Avatar/
│       ├── Button/
│       ├── Card/
│       ├── Footer/
│       └── Header/
└── package.json
```

## 参考リンク

- [Figma MCP Server Documentation](https://www.figma.com/developers/mcp)
- [Storybook MCP Addon](https://storybook.js.org/docs/sharing/mcp)
- [Tailwind CSS v4 CSS-first Configuration](https://tailwindcss.com/docs/configuration)

## ライセンス

MIT
