# 《数理世界大冒险》Math World Adventure

> 面向 6~12 岁小学生、与人教版数学教材同步的互动教育 APP
>
> 「数形结合 + 游戏化闯关」— 让每个孩子爱上数学思维

---

## 项目简介

《数理世界大冒险》以六大数学思维能力（数形结合、有序思考、分类讨论、转化思想、建模思想、逻辑推理）为培养目标，通过拖拽、连线、切割、旋转等交互操作，将抽象的数学概念转化为可触摸的游戏体验。

- 覆盖 1~6 年级全部 12 册教材、约 70 个单元
- 约 210 个关卡（每单元 3 关：操作感知 → 规律发现 → 综合应用）
- 8 种交互类型、12+ 种数学组件（十格阵、数轴、分数披萨、方阵等）
- 关卡完全由 JSON 配置驱动，支持热更新

## 技术架构

```
┌──────────────────────────────────────┐
│     C++ 关卡交互引擎 (math-engine-core) │
│     ConfigParser · SceneGraph · DragHandler │
│     CollisionDetector · AnimationSystem    │
├───────────────────┬──────────────────┤
│   iOS 原生客户端   │ Android 原生客户端 │
│   SwiftUI + Metal │ Compose + Skia   │
├───────────────────┴──────────────────┤
│     H5 辅助页面 (React)               │
│     主页 · 报告 · 管理后台            │
├──────────────────────────────────────┤
│         Go 微服务后端                 │
│    MySQL + Redis + OSS/CDN           │
└──────────────────────────────────────┘
```

## 快速开始

```bash
# 1. 克隆仓库
git clone <repo-url> && cd 李子瑶学数学

# 2. 编译 C++ 引擎（需要 CMake 3.20+ 和 C++17 编译器）
cd math-engine-core
cmake -B build && cmake --build build
cd build && ctest --output-on-failure

# 3. 启动 H5 前端开发服务器
cd mathworld-h5
npm install
npm run dev

# 4. 代码检查
npm run lint
```

浏览器打开 `http://localhost:5173` 即可看到主页。

## 目录结构

```
李子瑶学数学/
├── math-engine-core/          # C++ 关卡交互引擎（核心）
│   ├── include/mathworld/     # 引擎公开头文件
│   ├── src/                   # 引擎源码 + 数学交互组件
│   ├── tests/                 # Google Test 单元测试
│   ├── platforms/             # iOS/Android 交叉编译脚本
│   └── CMakeLists.txt
├── mathworld-h5/              # H5 辅助页面（React 前端）
│   ├── src/
│   │   ├── pages/            # React 页面（主页/报告/管理后台）
│   │   └── bridge/           # JS Bridge 封装
│   ├── package.json
│   └── vite.config.ts
├── docs/                     # 全部项目文档
│   ├── PRD.md                # 产品设计文档
│   ├── 开发文档.md            # 开发规范与实现指南
│   ├── 技术架构说明文档.md     # 技术架构与模块说明
│   ├── 开发计划与分工调度方案.md # 项目计划与角色分工
│   ├── 03-development/       # 开发层文档
│   ├── 04-api/               # API 参考文档
│   ├── 05-database/          # 数据库设计文档
│   ├── 06-ui-ux/             # UI/UX 设计规范
│   ├── 07-testing/           # 测试用例文档
│   └── 08-operations/        # 运维与部署文档
└── .trae/rules/              # 项目开发准则 (Project Rules)
```

| 目录 | 用途 |
|------|------|
| `math-engine-core/` | C++ 关卡交互引擎，全部数学组件实现，是整个客户端的核心 |
| `mathworld-h5/` | H5 辅助页面（主页、报告、管理后台），非核心交互展示 |
| `docs/` | 产品、架构、开发、API、运维的完整文档体系 |
| `.trae/rules/` | 项目编码规范、Commit 规范、安全红线等 |

## 文档入口

👉 **[docs/00_index.md](./docs/00_index.md)** — 完整文档导航索引

## 技术栈

| 层次 | 技术 |
|------|------|
| 关卡引擎 | C++17 + nlohmann/json + Google Test |
| iOS 客户端 | Swift 5.9+ + SwiftUI + Metal |
| Android 客户端 | Kotlin 1.9+ + Jetpack Compose + Skia |
| H5 辅助页面 | React 18 + React Router + Vite |
| 后端 | Go + Gin + gRPC |
| 数据库 | MySQL 8.0 + Redis |
| 测试 | Google Test (C++) + XCTest (iOS) + JUnit (Android) + Vitest (H5) + Playwright (E2E) |
| CI/CD | GitHub Actions + Docker + Kubernetes |

## 团队

| 角色 | 代号 | 职责 |
|------|------|------|
| 系统架构师 | Architect | 总调度、架构评审、外包对接 |
| C++ 引擎开发 | Engine-Dev | C++ 关卡交互引擎全部开发 |
| iOS 原生开发 | iOS-Dev | SwiftUI 客户端、Metal 渲染、JNI 桥接 |
| Android 原生开发 | Android-Dev | Compose 客户端、Skia 渲染、JNI 桥接 |
| 前端开发 | Frontend-Dev | H5 辅助页面、JS Bridge |
| 后端架构师 | Backend-Lead | Go 微服务、API 设计 |
| 数据库架构师 | DB-Architect | 数据模型、缓存策略 |
| 部署架构师 | DevOps | CI/CD、K8s、监控 |
| QA 守护者 | QA | 全链路测试、性能测试 |
| 文档工程师 | Doc-Engineer | 技术文档、关卡配置、上架物料 |

## 开发规范

本项目遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范，采用 Git Flow 分支管理。详见 [.trae/rules/project_rules.md](.trae/rules/project_rules.md)。

---

> 每天站会 15 分钟，每周五进度评审。遇到阻塞超过 2 小时请立即上报。