# 織某行銷工作室官網

文化價值的翻譯與共創平台

## 🌟 專案簡介

織某行銷工作室致力於協助非主流文化產業與地方微型品牌找到目標受眾。本網站整合了品牌展示、專案管理、文化商品電商、資料庫、募款等功能。

## 🛠 技術堆疊

- **前端**: Next.js 14 + TypeScript + Tailwind CSS
- **後端**: Next.js API Routes + Prisma
- **資料庫**: PostgreSQL (Supabase)
- **CMS**: Sanity.io (選用)
- **付款**: Stripe
- **部署**: Vercel

## 📋 功能列表

- ✅ 品牌形象官網
- ✅ 專案展示系統
- ✅ 文化商品電商
- ✅ 購物車與結帳流程
- ✅ 原民文化資料庫
- ✅ 紀錄片播放與管理
- ✅ 活動報名系統
- ✅ 募款與透明回饋
- ✅ 後台內容管理系統
- ✅ 分潤計算與報表
- ✅ 多語系支援 (中/英)

## 🚀 快速開始

### 環境需求

- Node.js 18+
- PostgreSQL 15+
- npm 或 yarn

### 安裝步驟

1. Clone 專案

```bash
git clone <repository-url>
cd zhimou-studio-website
```

2. 安裝相依套件

```bash
npm install
```

3. 設定環境變數

```bash
cp .env.example .env.local
# 編輯 .env.local 填入你的設定
```

4. 執行資料庫 migration

```bash
npm run db:generate
npm run db:migrate
```

5. 載入測試資料 (選用)

```bash
npm run db:seed
```

6. 啟動開發伺服器

```bash
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000)

### 測試帳號

- **Admin**: admin@zhimou.studio / admin123
- **Craftsperson**: craftsperson@zhimou.studio / craft123

### Stripe 測試卡號

- 成功付款: `4242 4242 4242 4242`
- 失敗付款: `4000 0000 0000 0002`

## 📚 文件

- [API 文件](./docs/API.md) (待建立)
- [部署指南](./docs/DEPLOYMENT.md) (待建立)
- [後台操作手冊](./docs/ADMIN_MANUAL.md) (待建立)
- [文化敏感性指南](./docs/CULTURAL_GUIDELINES.md) (待建立)

## 🧪 測試

```bash
# 單元測試
npm run test:unit

# E2E 測試
npm run test:e2e

# 無障礙測試
npm run test:a11y

# Lighthouse 效能測試
npm run test:lighthouse
```

## 📦 部署

### Vercel 部署

1. Push 到 GitHub
2. 在 Vercel 匯入專案
3. 設定環境變數
4. 自動部署

詳細步驟請參閱部署文件。

## 🏗 專案結構

```
zhimou-studio-website/
├── app/                    # Next.js App Router
│   ├── (public)/          # 公開頁面
│   ├── (admin)/           # 後台頁面
│   ├── api/               # API Routes
│   └── layout.tsx         # Root Layout
├── components/            # React 元件
│   ├── layout/            # 佈局元件
│   ├── home/              # 首頁元件
│   ├── shop/              # 商品元件
│   └── ui/                # 共用 UI 元件
├── lib/                   # 工具函數
│   ├── stores/            # Zustand stores
│   ├── utils.ts           # 通用工具
│   └── prisma.ts          # Prisma client
├── prisma/                # Prisma schema
│   ├── schema.prisma      # 資料庫模型
│   └── seed.ts            # 測試資料
├── types/                 # TypeScript 型別定義
└── public/                # 靜態檔案
```

## 🤝 貢獻指南

1. Fork 此專案
2. 建立 feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit 你的變更 (`git commit -m 'Add some AmazingFeature'`)
4. Push 到 branch (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📄 授權

本專案採用 MIT 授權

## 👥 團隊

**織某行銷工作室**

- 張瑀軒 - 品牌內容
- 莊閔媃 - 企劃總召
- 田蕾 - 設計溝通
- 黃毓庭 - 網站建置
- 秦愷辰 - 合作開發
- 陳琮翰 - 影像視覺

## 📞 聯絡我們

- Website: [https://zhimou.studio](https://zhimou.studio)
- Email: hello@zhimou.studio
- Instagram: [@zhimou.studio](https://instagram.com/zhimou.studio)
- Threads: [@zhimou.studio](https://threads.net/@zhimou.studio)

---

Made with ❤️ by Zhimou Marketing Studio

