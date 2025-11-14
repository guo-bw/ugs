# UGS 前端低耦合实现

本目录为依据 `AGENTS.md` 规范重新组织的前端代码，特点如下：

- **Feature-First 目录**：`src/features` 按业务模块划分，公共资源位于 `src/shared`、`src/lib`、`src/config`。
- **强约束注释**：所有组件/函数均附中文注释头，便于AI与人工协同维护。
- **服务层解耦**：统一 `lib/http/httpClient.ts` 管理 Axios 拦截器，通过入口注入 `getToken/onUnauthorized`，避免组件直接依赖存储实现。
- **Mock 标注**：仅剩分配/报到/分析等模块保留占位，Dashboard 等核心模块已接入真实 API 并做缓存。

## 快速开始

```bash
cd ugs-frontend-lowcoupling
npm install
npm run dev
```

- 开发端口：`3100`
- API 代理：`/api -> http://localhost:8080`

## 代码结构

```
src/
├─ app/                # 根组件与路由实例
├─ config/             # 菜单、路由等配置化描述
├─ features/           # 业务特性（auth、dashboard、demand 等）
├─ layouts/            # 应用壳布局及子组件
├─ lib/http/           # HTTP 客户端与拦截器
├─ shared/             # 可复用组件、store、hooks、types、utils
└─ styles/             # 全局样式
```

## 数据来源说明

| 模块 | 数据来源 | 说明 |
| ---- | -------- | ---- |
| auth | `[真实 API] /auth/*` | 登录、登出、用户信息 |
| dashboard | `[真实 API] /analytics/dashboard` + 配置 | 统计/动态走接口，角色文案仍由配置驱动 |
| demand | `[真实 API] /demand/*` | 列表、审批、提交、详情均可用 |
| plan/student | `[真实 API] /plan/*`、`/student/*` | 列表、筛选、详情/任务展示 |
| allocation/onboarding | `[真实 API] /allocation/*`、`/onboarding/*` | 支持学校确认、材料审核与到岗确认 |
| analytics | `[真实 API] /analytics/*` | 数据大屏 + 需求统计 |
| system user | `[真实 API] /system/user/*` | 用户列表、创建、重置密码、删除 |

## 待办/扩展

1. 在 ECharts 图表基础上补充导出能力与主题切换，方便宣传与离线留档。
2. Dashboard 接入更多指标（如按角色定制动作），并在 UI 层提供手动刷新按钮。
3. 引入 `Function_Index.md` 自动生成脚本，保持代码-文档一致。
