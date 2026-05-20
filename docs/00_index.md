# 《数理世界大冒险》文档总索引

> 版本：3.0 | 更新：2026-05-20
>
> 欢迎来到数理世界大冒险！本索引帮你快速找到所需文档。

---

## 📋 文档地图（按角色场景）

### 🎯 所有人 — 先看这里

| 文档 | 摘要 |
|------|------|
| [项目 README](../README.md) | 项目概览、快速开始、技术架构一图流 |
| [PRD v2.0](./PRD.md) | 产品定位、功能范围、目标用户、商业模式 |

### 👨‍💻 开发者

| 文档 | 摘要 |
|------|------|
| [开发文档 v3.0](./开发文档.md) | 系统模块设计、C++ 引擎接口、测试策略、部署运维 |
| [技术架构说明文档 v3.0](./技术架构说明文档.md) | 架构总览、技术栈定义、JNI/JS Bridge 协议、安全策略 |
| [关卡 JSON Schema](./03-development/json-schema.md) | JSON 配置字段定义与校验规则 |
| [引擎接口文档 (C API)](./03-development/engine-api.md) | C++ 引擎模块职责、C API 接口签名、数据结构 |
| [JS Bridge 通信协议](./03-development/js-bridge-protocol.md) | 原生客户端与 H5 双向通信约定 |
| [原生组件命名规范](./03-development/native-component-naming.md) | 原生客户端 UI 组件与 C++ 引擎渲染对象映射 |
| [数据埋点方案](./03-development/data-tracking.md) | 用户行为埋点事件定义 |

### 🔌 API / 后端

| 文档 | 摘要 |
|------|------|
| [API 接口文档](./04-api/api-reference.md) | 所有 REST API 端点、请求/响应示例、错误码 |
| [数据库设计文档](./05-database/database-design.md) | 表结构定义、索引策略、迁移记录 |

### 🎨 UI / UX

| 文档 | 摘要 |
|------|------|
| [UI/UX 设计规范](./06-ui-ux/ui-ux-spec.md) | 色彩、字体、布局、数学组件视觉标准 |

### 🧪 测试

| 文档 | 摘要 |
|------|------|
| [Bridge 测试用例](./07-testing/bridge-test-cases.md) | JS Bridge 各场景测试脚本与预期结果 |

### ⚙️ 运维 / 发布

| 文档 | 摘要 |
|------|------|
| [运维手册](./08-operations/ops-manual.md) | 部署流程、健康检查、日志监控、回滚操作 |
| [安全审计清单](./08-operations/security-audit.md) | 安全检查项、合规要求 |
| [App Store 上架清单](./08-operations/app-store-checklist.md) | 提审物料、审核要点 |

### 📊 项目管理

| 文档 | 摘要 |
|------|------|
| [开发计划与分工调度方案](./开发计划与分工调度方案.md) | 里程碑、任务分解、人力分配 |
| [项目进度](./项目进度.md) | 当前进度与风险跟踪 |

---

## 🗂 目录结构

```text
docs/
├── 00_index.md                       # ← 你在这里
├── PRD.md                            # 产品需求文档
├── 开发文档.md                        # 核心开发指南
├── 技术架构说明文档.md                 # 技术架构详述
├── 开发计划与分工调度方案.md            # 项目管理
├── 项目进度.md                        # 进度跟踪
├── 03-development/
│   ├── json-schema.md                # 关卡 JSON 配置规范
│   ├── engine-api.md                 # 引擎 C API 接口
│   ├── js-bridge-protocol.md         # JS Bridge 通信协议
│   ├── native-component-naming.md    # 原生组件与引擎对象命名
│   └── data-tracking.md             # 数据埋点方案
├── 04-api/
│   └── api-reference.md             # API 接口文档
├── 05-database/
│   └── database-design.md           # 数据库设计
├── 06-ui-ux/
│   └── ui-ux-spec.md                # UI/UX 设计规范
├── 07-testing/
│   └── bridge-test-cases.md         # Bridge 测试用例
└── 08-operations/
    ├── ops-manual.md                 # 运维手册
    ├── security-audit.md            # 安全审计清单
    └── app-store-checklist.md       # App Store 上架清单
```

---

## 🔗 外部资源

| 资源 | 链接 |
|------|------|
| 项目规则 (自动应用) | [project_rules.md](../.trae/rules/project_rules.md) |

---

> 💡 **找不到想要的？** 请查阅上方 [文档地图](#-文档地图按角色场景)，或联系文档维护团队。