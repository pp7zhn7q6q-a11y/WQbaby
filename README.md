# AI 提示词生成工作台

一个可直接部署的静态网页应用：

1. 先选择行业
2. 再选择行业常见工作内容（可多选）
3. 系统自动给出可选提示词策略（可多选）
4. 点击“确定”生成整套可复制提示词模板

## 本地预览

直接双击 `index.html` 即可打开。

如果你希望用本地服务预览，也可以在当前目录运行：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 对外分享（生成可访问链接）

这是纯静态站点，可直接部署到任意静态托管平台。

### 方案A：Vercel（推荐）

1. 把当前目录上传到 GitHub 仓库。
2. 打开 Vercel，选择 `Add New Project`，导入该仓库。
3. Framework 选择 `Other`，其余默认。
4. 点击 `Deploy`，几十秒后得到公开链接（例如 `https://xxx.vercel.app`）。

### 方案B：Netlify

1. 打开 Netlify，创建新站点。
2. 直接拖拽当前目录到 Netlify Deploy 页面，或连接 GitHub 自动部署。
3. 部署完成后拿到公开链接（例如 `https://xxx.netlify.app`）。

### 方案C：GitHub Pages

1. 将代码推送到 GitHub 仓库。
2. 仓库 `Settings -> Pages`。
3. Source 选择 `Deploy from a branch`，分支选 `main`、目录选 `/root`。
4. 保存后得到公开链接。

## 文件说明

- `index.html`：页面结构
- `styles.css`：界面样式与响应式布局
- `app.js`：行业/工作内容/提示词联动逻辑、模板生成与复制

## 可扩展项

如果你要改行业与工作内容，只需编辑 `app.js` 中 `INDUSTRY_DATA` 数据结构。
