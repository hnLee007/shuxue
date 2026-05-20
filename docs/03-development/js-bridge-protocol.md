# JS Bridge 通信协议

> 版本：2.0 | 更新：2026-05-20 | 适用：H5 ↔ iOS/Android 原生客户端

## 1. 通信方式

| 方向 | iOS | Android |
|------|-----|---------|
| 原生 → H5 | `evaluateJavaScript` | `evaluateJavascript` |
| H5 → 原生 | `WKScriptMessageHandler` | `JavascriptInterface` |

## 2. 消息格式

所有消息采用 JSON 字符串传递：

```json
{
  "action": "openLevel",
  "payload": {
    "levelId": "G3_U4_L5",
    "mode": "practice"
  },
  "callbackId": "cb_001"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `action` | string | ✅ | 动作名称 |
| `payload` | object | ✅ | 动作参数 |
| `callbackId` | string | ❌ | 回调标识，用于回传结果 |

## 3. 约定动作

| Action | 方向 | 说明 |
|--------|------|------|
| `openLevel` | H5 → 原生 | 打开指定关卡，payload: `{ levelId }` |
| `showReport` | H5 → 原生 | 展示思维雷达图 |
| `updateUserData` | 原生 → H5 | 同步用户进度 / 金币 |
| `onLevelComplete` | 原生 → H5 | 关卡完成，通知 H5 刷新状态 |
| `triggerAnimation` | 原生 ↔ H5 | 触发特定动画（如庆祝） |

## 4. 安全规则

- H5 不得直接调用原生敏感功能（文件读写、内购）
- 所有 action 必须通过白名单中转并鉴权
- WebView 仅加载内置或白名单域名，禁止跳转外部浏览器

## 5. 实现示例

### iOS 原生注册处理器

```swift
webView.configuration.userContentController.add(self, name: "nativeBridge")

func userContentController(
    _ userContentController: WKUserContentController,
    didReceive message: WKScriptMessage
) {
    guard let body = message.body as? String,
          let data = try? JSONDecoder().decode(BridgeMessage.self, from: Data(body.utf8))
    else { return }
    handleBridgeAction(data)
}
```

### H5 调用原生

```typescript
function callNative(action: string, payload: object, callbackId?: string) {
  const msg = JSON.stringify({ action, payload, callbackId });

  if (window.webkit?.messageHandlers) {
    // iOS
    window.webkit.messageHandlers.nativeBridge.postMessage(msg);
  } else if ((window as any).android) {
    // Android
    (window as any).android.nativeBridge(msg);
  }
}
```