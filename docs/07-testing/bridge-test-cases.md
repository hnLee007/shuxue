# H5 与原生交互测试用例

> 版本：1.0 | 更新：2026-05-20 | 适用：QA

## 1. 测试环境

| 平台 | 设备 | 系统版本 |
|------|------|---------|
| iOS | iPhone SE (真机) | iOS 15+ |
| Android | 红米 Note 9 (真机) | Android 11 |
| H5 | 本地测试服务器 | React 18 |

## 2. 测试用例

| 用例 ID | 动作 | 描述 | 预期结果 |
|---------|------|------|---------|
| BRIDGE-001 | H5 → 原生 `openLevel` | 发送 `{ action: "openLevel", payload: { levelId: "G1_U1_L1" } }` | 原生接收到，打开对应关卡，返回成功回调 |
| BRIDGE-002 | H5 → 原生 非法 action | 发送未注册的 action | 原生返回错误码，H5 显示默认提示 |
| BRIDGE-003 | 原生 → H5 `onLevelComplete` | 关卡完成时原生推送消息 | H5 收到，进度条更新，金币动画播放 |
| BRIDGE-004 | 超时处理 | H5 发送消息后 2 秒无响应 | H5 显示"网络开小差"，重试按钮出现 |
| BRIDGE-005 | 弱网下消息队列 | 连续发送 5 条消息，网络恢复 | 消息按序到达，无丢失 |
| BRIDGE-006 | WebView 加载失败 | 断网加载 H5 页面 | 显示原生兜底页面，提供"重试"按钮 |
| BRIDGE-007 | 双向调用并发 | H5 连续调用原生，同时原生推送 | 无死锁，消息按序处理 |

## 3. 测试脚本示例 (Playwright)

```typescript
import { test, expect } from '@playwright/test';

test('H5 调用原生 openLevel', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.click('#h5-button-open-level');
  await page.waitForTimeout(1000);
  const title = await page.textContent('#native-title');
  expect(title).toBe('数字小火车');
});
```