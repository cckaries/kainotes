# KaiNotes 部署指南（本機測試 & Coolify）

## 1. 環境變數（`.env`）
在 `deploy/` 目錄建立 `.env`（已列入 `.gitignore` 範本，請勿提交密碼）：

```env
DB_NAME=kainotes
DB_USER=kainotes
DB_PASSWORD=your_strong_db_password
DB_ROOT_PASSWORD=your_strong_root_password
WP_LOCAL_PORT=8088
```

## 2. 本機 Docker 測試
```bash
cd deploy
docker compose up -d
```
開啟 `http://127.0.0.1:8088` 完成 WordPress 初始安裝後，至後台「外掛」啟用 **`KaiNotes Core`**。

## 3. Coolify 部署注意事項（Vultr `kai-tokyo`）
- `db` 限制 `384m`（`innodb-buffer-pool-size=128M`）、`wordpress` 限制 `512m`，合計可控在 `900MB` 內。
- 在 Coolify 建立 Docker Compose 服務時：
  - 若要讓同機 `n8n` 透過內網直連 WordPress，請將服務加入 Coolify 預設網路（例如 `coolify`），n8n 即可直接呼叫 `http://wordpress/wp-json/kainotes/v1/notes`。
  - 正式對外時移除 `ports` 的對外綁定，改由 `cloudflared`（Cloudflare Tunnel）轉發至 `wordpress:80`。
