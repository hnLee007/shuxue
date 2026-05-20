# 原生 UI 组件拆分与命名规范

> 版本：2.0 | 更新：2026-05-20 | 适用：iOS/Android 原生客户端 + C++ 引擎

## 1. 组件命名规范

| 平台 | 前缀 | 示例 |
|------|------|------|
| iOS | `MA` + PascalCase | `MATenFrameView` |
| Android | `Math` + PascalCase | `MathTenFrameView` |
| H5 (React) | `Math` + PascalCase | `MathTenFrame` |

## 2. 公共 UI 组件清单

| 组件名 | 用途 | 关键属性 / 参数 |
|--------|------|----------------|
| `MAProgressBar` | 单元进度条 | `progress: Float`, `totalSteps: Int` |
| `MAThinkingRadar` | 思维雷达图 | `scores: [String: Int]` |
| `MALevelCard` | 关卡选择卡片 | `levelId: String`, `status: LevelStatus` |
| `MAStoryMap` | 年级故事地图 | `grade: Int`, `unlockedNodes: [String]` |

## 3. 数学交互组件

> ⚠️ v3.0 架构：所有数学交互组件的核心逻辑由 **C++ 引擎** 实现。原生客户端负责 Metal/Skia 渲染和手势转发，不实现交互逻辑。

### 3.1 渲染层组件封装（原生侧）

原生侧仅负责渲染 C++ 引擎输出的 RenderObject 列表，不做业务判断：

```swift
// iOS: Metal 渲染层 — 根据引擎 RenderObject 渲染
struct MARenderObject {
    var id: Int32
    var type: RenderType  // rect, circle, path, text, image
    var x, y, width, height: Float
    var rotation, opacity: Float
    var colorHex: String
    var interactive: Bool
}

// MetalRenderer 将 RenderObject 数组绘制到 Metal 纹理
class MetalRenderer {
    func renderObjects(_ objects: [MARenderObject]) { /* Metal 绘制 */ }
}

// 手势处理器 — 转发给 C++ 引擎
class MAGestureHandler {
    func handlePan(_ location: CGPoint, state: UIGestureRecognizer.State) {
        let objId = hitTest(location)
        let action: Int32 = (state == .began) ? 0 : (state == .changed) ? 1 : 2
        var response = TouchResponse()
        engine_handle_touch(objId, Float(location.x), Float(location.y), action, &response)
        // 根据 response 播放反馈
    }
}
```

```kotlin
// Android: Skia 渲染层
data class MathRenderObject(
    val id: Int,
    val type: Int,  // RENDER_RECT=0, RENDER_CIRCLE=1, ...
    val x: Float, val y: Float,
    val width: Float, val height: Float,
    val rotation: Float, val opacity: Float,
    val colorHex: String,
    val interactive: Boolean
)

class MathGestureHandler {
    fun handleTouch(objId: Int, x: Float, y: Float, action: Int): TouchResponse {
        val response = TouchResponse()
        engine_handle_touch(objId, x, y, action, response)
        return response
    }
}
```

### 3.2 C++ 引擎侧组件对应关系

所有数学交互组件都由 C++ 引擎中的 SceneGraph 管理，RenderObject 类型映射：

| C++ RenderType | 数学场景 | 典型关卡示例 |
|---------------|---------|-------------|
| `RENDER_RECT` (grid layout) | 十格阵 (TenFrame) | 一年级数数/加减法 |
| `RENDER_RECT` (array layout) | 方阵 (GridArray) | 乘法启蒙 |
| `RENDER_CIRCLE` + `RENDER_PATH` | 分数披萨 (FractionPie) | 三年级分数 |
| `RENDER_RECT` (line layout) | 数轴 (NumberLine) | 数的大小比较 |
| `RENDER_RECT` (scale layout) | 天平 (BalanceScale) | 等量关系 |
| `RENDER_PATH` | 图形切割/连线 | 几何分割 |

## 4. H5 辅助页面组件

H5 仅负责非交互页面（主页、报告、管理后台），组件命名前缀同上：

| H5 组件 | 用途 |
|---------|------|
| `MathHomePage` | 关卡地图主页 |
| `MathReportPage` | 家长思维评估报告 |
| `MathAdminPanel` | 后台管理 |

## 5. 组件通信

- 原生 ↔ C++ 引擎：通过 JNI 桥接（C API），详见 [引擎接口文档](./engine-api.md)。
- H5 ↔ 原生：通过 JS Bridge，详见 [JS Bridge 协议文档](./js-bridge-protocol.md)。