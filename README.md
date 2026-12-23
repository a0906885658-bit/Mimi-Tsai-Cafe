# Mimi Tsai Cafe

陽光、手沖咖啡與貓咪的慢活角落 — 以 **React 19 + TypeScript + Vite 8 + Tailwind CSS v4** 打造的純前端單頁應用（SPA），支援線上點餐、店貓值班訂位、優惠券兌換與會員集點等功能。

- **線上預覽（GitHub Pages）**：`https://a0906885658-bit.github.io/Mimi-Tsai-Cafe/`（啟用 GitHub Pages 並推送至 `main` 分支後生效）
- **技術棧**：React 19、TypeScript 7、Vite 8、Tailwind CSS v4

---

## 專案結構

```text
Mimi-Tsai-Cafe/
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Actions 自動建置與部署 Pages 流程
├── src/
│   ├── assets/images/       # 品牌標誌、店貓頭像與餐點圖片
│   ├── components/          # Header、BottomNav、ResilientImage、插圖等共用元件
│   ├── data/cafeData.ts     # 菜單、貓咪資料、訂位時段與優惠券資料（使用 ES import）
│   ├── screens/             # 各畫面頁面元件
│   ├── App.tsx              # 主應用與畫面狀態管理（含 localStorage 持久化）
│   ├── index.css            # Tailwind CSS v4 主題設定與全域樣式
│   ├── main.tsx             # React 進入點
│   └── types.ts             # TypeScript 型別定義
├── .env.example             # 環境變數範本
├── .gitignore               # Git 忽略規則
├── index.html               # HTML 模板
├── package.json             # 專案資訊、腳本與相依套件
├── tsconfig.json            # TypeScript 設定
├── vite.config.ts           # Vite 建置與相對路徑設定
└── README.md                # 本文件
```

---

## 環境需求

- **Node.js**：`>= 20.19.0`（GitHub Actions 使用 `Node.js 22 LTS`）
- **npm**：隨 Node.js 內建

---

## 任務一：`package.json` 設定、套件安裝與啟動驗證

### 已完成的調整

1. **更新專案中繼資料**：
   - `name`：`react-example` → `mimi-tsai-cafe`
   - `version`：`0.0.0` → `1.0.0`
   - 新增 `description` 與 `engines.node`（`>=20.19.0`）
2. **清理未使用的範本套件**（原 AI Studio 範本包含未在 `src/` 使用的後端與工具套件）：
   - 移除 `@google/genai`、`express`、`@types/express`、`dotenv`、`tsx`、`autoprefixer`、`esbuild`、`lucide-react`、`motion`
   - `dependencies` 保留實際執行期套件：`react`、`react-dom`
   - `devDependencies` 保留建置與型別檢查套件：`vite`、`@vitejs/plugin-react`、`tailwindcss`、`@tailwindcss/vite`、`typescript`、`@types/node`、`@types/react`、`@types/react-dom`
3. **整理常用 `scripts`**：
   - `npm run dev`：啟動開發伺服器（`http://localhost:3000`）
   - `npm run typecheck`：執行 TypeScript 型別檢查（`tsc --noEmit`）
   - `npm run lint`：同 `typecheck`（相容既有指令）
   - `npm run build`：建置正式環境靜態檔案至 `dist/`
   - `npm run preview`：在本機預覽 `dist/` 建置結果（`http://localhost:4173`）
   - `npm run clean`：清除 `dist/`（移除原先無用的 `server.js` 項目）

### 安裝與啟動步驟

```bash
# 1. 安裝套件（首次安裝會產生 package-lock.json，請一併提交至 Git）
npm install

# 2. 啟動開發伺服器
npm run dev

# 3. 型別檢查
npm run typecheck

# 4. 正式建置
npm run build

# 5. 預覽正式建置結果
npm run preview
```

### 驗證結果（2026-12-23）

- `npm install`：新增 42 個套件、0 個漏洞（`found 0 vulnerabilities`）
- `npm run typecheck`：通過（0 errors）
- `npm run build`：成功建置（63 ms，0 warnings），所有 12 張圖片皆已完成打包與 hash 命名
- `npm run dev`：成功啟動於 `http://localhost:3000/`，`/`、`/src/main.tsx`、`/src/data/cafeData.ts`、`/src/index.css` 皆回應 `HTTP 200`

---

## 任務二：GitHub Actions 自動部署（GitHub Pages）

### 部署前必做的靜態資源修正

原專案在 `src/data/cafeData.ts` 使用根路徑字串（如 `/src/assets/images/...`），在 GitHub Pages 子路徑（`/Mimi-Tsai-Cafe/`）部署時會出現 404 破圖。已進行以下修正：

1. **`src/data/cafeData.ts`**：將 12 張圖片全部改為 **ES Module 靜態匯入**（`import ... from '../assets/images/...'`），交由 Vite 打包並產生帶 hash 的檔名與相對資源 URL。
2. **`vite.config.ts`**：
   - 新增 `base: process.env.VITE_BASE_PATH || './'`，使建置輸出可同時相容於本機預覽、GitHub Pages 子路徑與自訂網域（亦可透過 `VITE_BASE_PATH` 覆寫）。
   - 將 `__dirname` 更新為 ESM 原生 `import.meta.dirname`，消除 Vite 8 未來版本相容性警告。
   - 保留既有 `copy-unbundled-src-assets` plugin（若日後確認無其他外部根路徑引用，可移除該 plugin 以縮小 `dist/` 體積）。

### Workflow 說明

設定檔位於 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，包含兩個 job：

1. **`build`**：Checkout → Setup Node.js 22（啟用 npm 快取）→ `npm ci` → `npm run typecheck` → `npm run build` → `actions/configure-pages@v5` → 上傳 `./dist` 為 Pages artifact
2. **`deploy`**：使用 `actions/deploy-pages@v4` 部署至 `github-pages` 環境

觸發條件：
- 推送至 `main` 分支時自動觸發
- 支援在 GitHub 頁面的 **Actions → Deploy to GitHub Pages → Run workflow** 手動觸發

### 首次啟用 GitHub Pages 設定步驟

1. 將本次修改（含 **`package-lock.json`**、`.github/workflows/deploy.yml`、`.gitignore`、`README.md` 等）提交並推送到 `main` 分支：
   ```bash
   git add .gitignore package.json package-lock.json vite.config.ts src/data/cafeData.ts .github/workflows/deploy.yml README.md
   git commit -m "chore: configure package, gitignore, GitHub Pages deploy, and README"
   git push origin main
   ```
2. 前往 GitHub Repository → **Settings** → **Pages**。
3. 在 **Build and deployment** 下的 **Source** 選擇 **GitHub Actions**。
4. 切至 **Actions** 分頁，確認 `Deploy to GitHub Pages` workflow 執行成功（綠燈）。
5. 部署完成後，即可透過 `https://a0906885658-bit.github.io/Mimi-Tsai-Cafe/` 存取網站。

---

## 任務三：`.gitignore` 設計

已重新整理 [`.gitignore`](.gitignore)，涵蓋以下類別：

| 類別 | 忽略項目 | 說明 |
| --- | --- | --- |
| 相依套件 | `node_modules/`、`.pnp*` | 體積龐大，應透過 `package-lock.json` 還原 |
| 建置輸出 | `dist/`、`dist-ssr/`、`build/`、`*.local` | 編譯產物，由 CI/CD 重新建置 |
| 測試與覆蓋率 | `coverage/`、`.nyc_output/` | 本機測試報告 |
| 快取與暫存 | `.vite/`、`.cache/`、`*.tsbuildinfo`、`tmp/`、`*.tmp`、`*.bak`、`*.swp` | 開發過程暫存檔 |
| 紀錄檔 | `logs/`、`*.log`、`npm-debug.log*`、`yarn-*.log*`、`pnpm-debug.log*` | 除錯紀錄 |
| 環境與隱私檔 | `.env`、`.env.*`、`*.pem`、`*.key`、`*.p12`、`secrets/` | 避免外洩金鑰與敏感資訊（例外保留 `!.env.example`） |
| 作業系統檔 | `.DS_Store`、`._*`、`Thumbs.db`、`Desktop.ini` | macOS / Windows 系統中繼檔 |
| 編輯器設定 | `.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/`、`*.sln` | 個人 IDE 設定 |
| 重複備份資料夾 | `design/Mimi-Tsai-Cafe/` | 避免誤將內嵌的重複 repo clone 一併上傳 |

> **重要提醒**：`package-lock.json` **不可**加入 `.gitignore`，因為 GitHub Actions 的 `npm ci` 指令需要它來確保相依套件版本一致。

---

## 環境變數與安全性提醒

- 請勿將真實的 API Key、憑證或 `.env` 檔案提交至 Git。
- 參考 `.env.example` 建立本機 `.env` 檔案（已被 `.gitignore` 忽略）。
- 目前版本為純前端 SPA（使用 `localStorage` 儲存購物車、點數與訂單狀態），部署至 GitHub Pages 無需設定任何 Secrets。

---

## 備註

- 任務說明中提及 `README.m`，已依 GitHub 標準慣例建立為 `README.md`。
- 原工作目錄存在未追蹤的巢狀資料夾 `design/Mimi-Tsai-Cafe/`（重複的 repo 複本），已先透過 `.gitignore` 排除，未擅自刪除。確認不需要後可自行移除。
