# CLAUDE.md

このファイルは、Claude Code がこのリポジトリで作業する際のガイドラインです。

## プロジェクト概要

**task-board** — タスク管理ボードアプリケーション。

タスクの追加・完了/未完了の切り替え・削除ができ、内容は localStorage に保存されるため
リロードしても消えません。完了済みタスクはグレー表示になります。

## デプロイ先

本番環境は GitHub Pages で公開しています。

- **公開URL**: https://nexus-mt.github.io/task-board/
- `main` ブランチへ push すると、GitHub Actions（`.github/workflows/deploy.yml`）が
  自動でビルドしてデプロイします。手動操作は不要です。
- デプロイ状況: https://github.com/nexus-mt/task-board/actions

## 技術スタック

- **言語**: JavaScript（JSX）
- **UI ライブラリ**: React 18（関数コンポーネント + Hooks）
- **ビルドツール**: Vite 5（`@vitejs/plugin-react`）
- **状態管理**: React の `useState` / `useEffect`（外部ライブラリは未使用）
- **永続化**: ブラウザの localStorage（キー: `task-board.tasks`）
- **スタイル**: プレーンな CSS（`App.css` / `index.css`）
- **ホスティング**: GitHub Pages + GitHub Actions

### ディレクトリ構成

```
task-board/
├─ index.html            # エントリHTML
├─ vite.config.js        # Vite設定（base は本番のみ '/task-board/'）
├─ src/
│  ├─ main.jsx           # Reactのマウント処理
│  ├─ App.jsx            # メインコンポーネント（タスクの状態とロジック）
│  ├─ App.css            # App用スタイル
│  └─ index.css          # 全体のベーススタイル
└─ .github/workflows/
   └─ deploy.yml         # GitHub Pages自動デプロイ
```

## Git 運用ルール

**コードを変更するたびに、GitHub にプッシュすること。** これは必須ルールです。

作業サイクルは常に以下を守ってください。

1. コードを変更する
2. 変更内容を確認する（`git status` / `git diff`）
3. 意味のある単位でコミットする（`git add` → `git commit`）
4. **`git push` で即座に GitHub に反映する**

### 具体的なルール

- 1つのまとまった変更が完了したら、放置せず必ずコミット＆プッシュする。
- コミットメッセージは変更内容が分かるように記述する（例: `feat: タスクのドラッグ&ドロップを追加`）。
- 作業途中でも、動作する区切りごとにこまめにコミット・プッシュしてバックアップを残す。
- `main` ブランチへ直接プッシュする前に、変更が壊れていないか確認する（ビルド / テストが通ること）。

### 初回セットアップ（まだ Git 未初期化の場合）

```bash
git init
git branch -M main
git add .
git commit -m "chore: 初期コミット"
git remote add origin <GitHub リポジトリの URL>
git push -u origin main
```

以降は変更のたびに `git add` → `git commit` → `git push` を繰り返します。

### コミットメッセージ規約

[Conventional Commits](https://www.conventionalcommits.org/) 形式を推奨します。

- `feat:` 新機能
- `fix:` バグ修正
- `refactor:` リファクタリング
- `docs:` ドキュメント
- `chore:` 設定・雑務
- `test:` テスト

## 開発コマンド

```bash
npm install      # 依存関係のインストール
npm run dev      # 開発サーバー起動（http://localhost:5173/）
npm run build    # 本番ビルド（dist/ に出力）
npm run preview  # ビルド結果をローカルで確認
```

> テストは未導入。追加した場合はここに `npm test` を追記してください。

## コンポーネント / 命名規約

現在のコードで採用している命名ルールに合わせてください。

- **コンポーネント**: パスカルケース（`App`）。1ファイル1コンポーネントを基本とし、
  ファイル名もコンポーネント名に合わせる（`App.jsx`）。
- **コンポーネントのCSS**: 同名の `.css` を隣に置く（`App.jsx` ↔ `App.css`）。
- **関数・変数**: キャメルケース（`addTask`, `toggleTask`, `deleteTask`, `remaining`）。
  イベントハンドラは「動詞 + 対象」で命名する（`addTask` / `deleteTask` など）。
- **定数**: モジュールスコープの固定値はアッパースネークケース（`STORAGE_KEY`）。
- **CSS クラス名**: ケバブケース（`task-form`, `task-input`, `task-item`）。
  状態を表すクラスは形容詞1語（`done`）で、`.task-item.done` のように組み合わせる。
- **state**: `useState` は `[値, set値]` の形（`[tasks, setTasks]`, `[input, setInput]`）。
- **JSX**: リスト描画時は安定した `key`（タスクの `id`）を必ず指定する。

## コーディング方針

- 既存のコードのスタイル（命名・インデント・コメント量）に合わせる。
- 変更は小さく、目的を明確に保つ。
- 動作確認をしてからコミットする。
