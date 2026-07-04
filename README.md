# Sub2API UI Enhance

基于 [Sub2API](https://github.com/Wei-Shaw/sub2api) 的 UI 增强与文档整合 Fork。保留原版全部后端能力，重做前端视觉体验，并将 VitePress 文档站嵌入主应用，做到部署即可用、打开即上手。

> **一句话概括：** 拿来就能用的 Sub2API——更好看的界面、更完整的文档、更顺滑的上手体验。

## 效果预览

<!-- 在 assets/ 目录放入截图后取消注释 -->
<!-- ![首页](assets/screenshot-home.png) -->
<!-- ![管理后台](assets/screenshot-admin.png) -->
<!-- ![内置文档](assets/screenshot-docs.png) -->
<!-- ![登录页面](assets/screenshot-login.png) -->

## 相较于原版的改动

### UI 改造

- **玻璃拟态视觉风格：** 首页、登录/注册、后台框架、侧栏、顶栏、卡片组件统一采用 glassmorphism 设计语言，搭配模糊背景与渐变色彩。
- **完整暗色模式：** 所有页面与组件均适配 Light / Dark 双主题，跟随系统或手动切换。
- **首页重做：** 全新 Landing Page，突出功能亮点与快速入口。
- **Setup Wizard：** 首次启动引导向导，降低配置门槛。
- **模型市场页面：** 新增 Model Marketplace 视图，直观展示可用模型。

### 文档集成

- **内置 VitePress 文档站：** 文档源码收在 `docs/site`，构建后输出到 `frontend/public/demo-docs`，前端通过 `/docs` 路由以 iframe 嵌入，自动同步主应用的主题色与语言设置。
- **无需另建文档服务：** 部署一个实例即同时拥有应用 + 文档，减少运维负担。
- **支付接入文档、API 参考、管理员指南等均已就位。**

### 开箱即用

- **环境变量驱动配置：** 通过 `.env` 或 docker-compose 环境变量完成全部配置，无需手动编辑配置文件。
- **首次运行自动初始化：** 数据库迁移、管理员账号创建均在首次启动时自动完成，无需 Setup Wizard 也能正常工作。
- **Demo 化展示内容：** 接入说明、Base URL、API Key 和示例数据均使用占位内容，可直接用于演示或二次开发。

## 快速部署

### Docker Compose（推荐，含 PostgreSQL + Redis）

```bash
# 克隆仓库
git clone https://github.com/Wei-Shaw/sub2api_uienhance.git
cd sub2api_uienhance/deploy

# 复制环境变量模板并按需修改
cp .env.example .env

# 启动全部服务（应用 + PostgreSQL + Redis）
docker-compose up -d

# 查看日志
docker-compose logs -f sub2api_uienhance

# 访问
# http://localhost:8080
```

### Docker Compose（Standalone，自备数据库）

```bash
# 确保已有外部 PostgreSQL 和 Redis，在 .env 中配置连接信息
docker-compose -f docker-compose.standalone.yml up -d
```

### 二进制部署

```bash
# 下载对应平台的 Release 包，解压到 /opt/sub2api_uienhance
# 复制配置文件
cp deploy/config.example.yaml /etc/sub2api_uienhance/config.yaml

# 安装 systemd 服务
sudo cp deploy/sub2api_uienhance.service /etc/systemd/system/
sudo systemctl enable --now sub2api_uienhance

# 查看状态
sudo systemctl status sub2api_uienhance
```

## 项目结构

```text
.
├── backend/      # Go 后端服务，保留 Sub2API 全部核心能力
├── frontend/     # Vue 3 前端，玻璃拟态 UI + 内置文档入口
├── docs/         # VitePress 文档站源码 → 构建输出到 frontend/public/demo-docs
├── deploy/       # Docker Compose、systemd、部署脚本与配置模板
├── assets/       # 静态资产（截图等）
├── tools/        # 辅助脚本
└── package.json  # 根目录聚合构建脚本
```

## 本地开发

```bash
# 安装依赖
pnpm --dir frontend install
npm --prefix docs install

# 启动前端开发服务器
pnpm --dir frontend run dev

# 启动文档站开发服务器
npm --prefix docs run docs:dev

# 一次性构建文档 + 前端
npm run build

# 构建后端
cd backend
go build -tags embed -o sub2api_uienhance ./cmd/server
```

## 说明

本仓库是 Sub2API 的 UI 与文档整合增强版本，不是全新后端实现。后端 API、数据库结构、部署架构与上游保持兼容。重点在于提供更完整的前端体验、更一致的视觉系统，以及随应用一起交付的文档站。

## License

沿用原项目许可证，详见 [LICENSE](LICENSE)。
