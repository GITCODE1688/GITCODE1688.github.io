# 對外網址
網站網址會對應到儲存庫中的檔案路徑。

## 新增靜態網頁

將網頁檔案新增到 `public/` 目錄，提交到 `main` 分支並等待 GitHub Actions 的 GitHub Pages 部署成功。Vite 會自動將 `public/` 內的檔案複製到網站根目錄，不需要修改 `vite.config.ts` 或 `build.rollupOptions.input`。

例如：

- `public/msg.html` → https://gitcode1688.github.io/msg.html
- `public/msg/msg.html` → https://gitcode1688.github.io/msg/msg.html

可以在 GitHub 選擇 **Add file → Create new file**，在檔名欄輸入完整路徑，例如 `public/msg/msg.html`，編輯內容後提交即可。CSS、圖片及其他靜態資源也可以放在 `public/` 中，網址會依檔案路徑對應。

## 修改首頁內容或新增首頁連結

首頁 `index.html` 會載入 React 應用程式；首頁上顯示的內容與連結應修改 `App.tsx`，而不是直接修改 `index.html`。例如，要在首頁新增前往 `The_Wealth_Protocol.html` 的連結，可在 `App.tsx` 的 JSX 中加入：

```tsx
<a href="/The_Wealth_Protocol.html">前往 The Wealth Protocol</a>
```

若目標是新增一個獨立的靜態網頁，先將 HTML 放入 `public/`，再於 `App.tsx` 加上指向該網頁的連結。提交變更並等待 GitHub Actions 的 GitHub Pages 部署成功後，首頁與新網頁才會更新。

## 限制

`public/` 僅適合靜態網頁與靜態資源。HTML、CSS 和瀏覽器端 JavaScript 會原樣發布；不會由 Vite 編譯或打包。請勿在此放置需要伺服器執行的程式，或需要 Vite 編譯的 React、TSX、TypeScript 等程式碼。

## 根目錄既有網頁

- https://gitcode1688.github.io/The_Wealth_Protocol.html
- https://gitcode1688.github.io/msg.html
