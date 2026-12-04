# KaiNotes

KaiNotes 財經筆記網站專案，包含極輕量前端原型、WordPress 核心外掛（`kainotes-core`）與 Docker 部署設定。

## 目錄結構

- `frontend/`：單頁前端原型（可獨立於瀏覽器開啟，或搭配 `KN_API` 串接後端）。
- `wp-content/plugins/kainotes-core/`：WordPress 自訂外掛（`kn_note` 文章類型、REST API `kainotes/v1`、伺服器端付費牆與 SEO SSR）。
- `deploy/`：Docker Compose 部署設定與說明。
- `api-samples/`：API 回應格式範例。
- `tools/`：API 模擬測試工具（`api-mock-test.js`）。
- `docs/`：設計規範與架構文件。

## 本機預覽（前端原型）

直接用瀏覽器開啟 `frontend/index.html`，或在專案根目錄啟動本機靜態伺服器：

```bash
python3 -m http.server 8766 --bind 127.0.0.1 --directory frontend
```

開啟 `http://127.0.0.1:8766/` 即可瀏覽。

## 部署測試環境（Docker）

請參閱 [deploy/README.md](deploy/README.md)。
