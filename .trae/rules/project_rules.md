# 《数理世界大冒险》项目开发准则 (Project Rules)

> 版本：1.0 | 更新：2026-05-20 | 所有开发人员必须遵守

---

## 一、代码规范速查

### C++（引擎层）
- 标准：**C++17**
- 格式化：`clang-format`（配置文件在仓库根目录）
- 命名：
  - 类名 `PascalCase`：`SceneManager`
  - 方法 `camelCase`：`handleTouch()`
  - 常量 `kXxx`：`kMaxObjects`
  - 成员变量 `trailing_underscore_`：`scene_root_`
- 禁止：裸指针、全局变量、`using namespace std`
- 单元测试：Google Test，覆盖率 ≥ 85%

### Swift（iOS）
- 标准：Swift 5.9+
- Lint：`SwiftLint`
- 命名：
  - 类名 `MA` 前缀 + `PascalCase`：`MATenFrameView`
  - 函数/变量：`lowerCamelCase`
- 禁止：硬编码关卡逻辑

### Kotlin（Android）
- 标准：Kotlin 1.9+
- Lint：`ktlint`
- 命名：
  - 类名 `Math` 前缀 + `PascalCase`：`MathTenFrameView`
  - 资源文件：`snake_case`
- 禁止：硬编码关卡逻辑

### TypeScript（H5）
- Lint：ESLint + Prettier（Airbnb 规则）
- 组件：React 函数组件 + Hooks

---

## 二、Commit 规范

使用 [Conventional Commits](https://www.conventionalcommits.org/)：

```
feat(engine): 添加拖拽碰撞检测
fix(ios): 修复十格阵小数显示错误
docs(api): 更新用户接口文档
refactor(android): 重写手势处理模块
test(h5): 添加 Bridge 通信测试
chore(repo): 更新 GitHub Actions 配置
```

---

## 三、分支管理

```
main        ← 生产（受保护，禁止直推）
develop     ← 日常集成（受保护）
feature/*   ← 功能分支，从 develop 拉出
release/*   ← 预发布分支
hotfix/*    ← 紧急修复，从 main 拉出
```

- PR 必须通过 CI（编译 + 测试 + Lint）且至少 1 人 Review
- 合并策略：**Squash and Merge**

---

## 四、关键命名规范

### 关卡 ID
```
G{年级}_U{单元}_L{课序号}
例：G1_U2_L3 = 一年级第二单元第3课
```

### Git 仓库（调整后）

| 仓库 | 语言 | 负责人 |
|------|------|--------|
| `math-engine-core` | C++ | Engine-Dev |
| `MathWorld-iOS` | Swift | iOS-Dev |
| `MathWorld-Android` | Kotlin | Android-Dev |
| `mathworld-h5` | TypeScript | Frontend-Dev |
| `mathworld-server` | Go | Backend-Lead |
| `math-content` | JSON | Doc-Engineer |

> ⚠️ 架构调整：C++ 引擎 + iOS/Android 原生 + H5 辅助；核心交互由 C++ 引擎实现。

---

## 五、测试要求

| 层级 | 覆盖率 | 工具 |
|------|--------|------|
| C++ 引擎 | ≥ 85% | Google Test |
| iOS 业务逻辑 | ≥ 70% | XCTest |
| Android 业务逻辑 | ≥ 70% | JUnit + Mockito |
| H5 页面 | 关键路径 | Playwright |
| 后端 API | 所有端点 | Go testing |

---

## 六、性能指标（硬性要求）

- 关卡首次加载：**< 2 秒**
- 拖拽交互响应：**< 16ms**（不掉帧）
- 核心交互：**稳定 60fps**
- 单关卡内存：**< 200MB**
- API 响应 P95：**< 300ms**
- 低端设备掉帧率：**≤ 5%**

---

## 七、安全红线

1. 全站 HTTPS，启用 HSTS
2. 用户手机号 AES-256 加密存储
3. Token 存 Keychain / Keystore
4. WebView 仅加载白名单域名
5. API 限流：登录 5次/分钟，其他 60次/分钟
6. 儿童隐私：不索要通讯录/位置/相册
7. 关卡配置 MD5 完整性校验

---

## 八、禁止事项

- ❌ 在任何平台代码中硬编码关卡逻辑（必须 JSON 驱动）
- ❌ 跳过 Code Review 直接合并到 develop/main
- ❌ 提交未格式化的代码（SwiftLint/ktlint/ESLint 必须通过）
- ❌ 在 WebView 中加载非白名单域名
- ❌ 在日志中打印用户手机号、Token 等敏感信息

---

## 九、每日开发检查清单

- [ ] 代码已格式化（clang-format / SwiftLint / ktlint / ESLint / gofmt）
- [ ] 新增代码有对应的单元测试
- [ ] Commit message 符合 Conventional Commits
- [ ] PR 已分配 Reviewer
- [ ] CI 全部绿灯
- [ ] 没有遗留的 TODO / FIXME（或已记录 Issue）

## 十、进度同步制度

### 必做事项
1. **每日站会**：15 分钟，每人汇报昨天做了什么、今天做什么、有无阻塞
2. **进度更新**：每完成一个任务，**必须立即**更新 `docs/项目进度.md`，在对应任务行填写完成时间和备注
3. **阻塞上报**：超过 2 小时的阻塞必须上报 PM，并写入进度文档

### 进度更新规范
```
更新文件：docs/项目进度.md
更新内容：找到自己负责的任务行 → 修改状态为 🟢已完成 → 填写完成日期 → 添加备注
示例：
  | P0-6 | 后端工程初始化 | Backend-Lead | 🟢 已完成 | 5/20 | 5/20 | Gin + GORM + Redis |
```

### 每周五评审
- 对比 `docs/项目进度.md` 与计划，识别偏差
- 更新阶段完成度百分比
- 调整下周计划，记录到文档"更新记录"表

---

## 十一、环境切换

| 环境 | 用途 | 特点 |
|------|------|------|
| Dev | 本地开发 | Debug 开启、Mock 数据 |
| Staging | 预发布 | 性能监控开启、测试服务器 |
| Production | 正式 | 全部优化、代码混淆 |

通过 `xcconfig` (iOS) / `buildTypes` (Android) / `.env` (H5) 切换。

---

## 十二、安装的 GitHub 工具/Skills

| 工具 | 仓库 | 用途 | 必须 |
|------|------|------|------|
| nlohmann/json | github.com/nlohmann/json | C++ JSON 解析 | ✅ |
| Google Test | github.com/google/googletest | C++ 单元测试 | ✅ |
| SwiftLint | github.com/realm/SwiftLint | Swift Lint | ✅ |
| ktlint | github.com/pinterest/ktlint | Kotlin Lint | ✅ |
| ajv | github.com/ajv-validator/ajv | JSON Schema 校验 | ✅ |
| Vitest | github.com/vitest-dev/vitest | TS 单元测试 | ✅ |
| Playwright | github.com/microsoft/playwright | E2E 测试 | ✅ |
| json-yaml-validate | github.com/GrantBirki/json-yaml-validate | CI JSON 校验 | ✅ |
| lottie-ios | github.com/airbnb/lottie-ios | iOS 动画 | 按需 |
| lottie-android | github.com/airbnb/lottie-android | Android 动画 | 按需 |
| lottie-web | github.com/airbnb/lottie-web | Web 动画 | 按需 |
| GSAP | github.com/greensock/GSAP | 高级动画 | 按需 |

---

> **项目总调度提醒**：每天站会 15 分钟，每周五进度评审。遇到阻塞超过 2 小时请立即上报。