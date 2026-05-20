# 关卡 JSON Schema 定义

> 版本：1.0 | 更新：2026-05-20 | 关联：开发文档、PRD

## 1. 目的

定义所有关卡配置的统一数据结构，供 C++ 引擎解析、教研团队填表、CI 工具校验使用。

## 2. 顶层结构

```json
{
  "levelId": "G2_U3_L2",
  "grade": 2,
  "unit": 3,
  "title": "魔法方阵",
  "thinkingTarget": ["数形结合", "有序思考"],
  "preLevel": "G2_U3_L1",
  "stages": []
}
```

### 字段约束

| 字段 | 类型 | 必填 | 描述 |
|------|------|------|------|
| `levelId` | string | ✅ | 格式 `G{年级}_U{单元}_L{课序}`，全局唯一 |
| `grade` | number | ✅ | 1-6 |
| `unit` | number | ✅ | 对应教材单元号 |
| `title` | string | ✅ | 关卡标题 |
| `thinkingTarget` | string[] | ✅ | 枚举值：`"数形结合"` `"有序思考"` `"分类讨论"` `"转化思想"` `"建模思想"` `"逻辑推理"` |
| `preLevel` | string | ❌ | 前置关卡 ID |
| `stages` | array | ✅ | 至少 1 个，最多 5 个阶段 |

## 3. 阶段（Stage）结构

```json
{
  "stageId": "S1",
  "type": "drag_and_drop",
  "description": "将苹果拖入十格阵",
  "config": {},
  "feedback": {}
}
```

### 支持的 `type` 枚举

| type | 说明 |
|------|------|
| `drag_and_drop` | 拖拽 |
| `draw_line` | 连线 / 切割 |
| `cut_shape` | 图形切割 |
| `rotate` | 旋转 |
| `tap_select` | 点击选择 |
| `fill_blank` | 填空 |
| `video_tutorial` | 动画演示 |
| `free_build` | 自由搭建 |

## 4. 各交互类型 config 定义

### 4.1 drag_and_drop

```json
{
  "source": "right_panel",
  "targets": [{ "id": "target1", "type": "grid", "layout": { "rows": 1, "cols": 5 } }],
  "items": [{ "id": "apple", "count": 5, "value": 1, "snapTo": "target1" }],
  "correctSnap": { "target1": [0, 1, 2, 3, 4] },
  "maxErrors": 3
}
```

### 4.2 draw_line

```json
{
  "canvasType": "grid|free",
  "points": [{ "id": "A", "x": 0, "y": 0 }, { "id": "B", "x": 5, "y": 5 }],
  "correctPaths": [["A", "B"]],
  "tolerance": 20
}
```

### 4.3 cut_shape

```json
{
  "shape": "circle|rectangle|triangle",
  "cutType": "radial|linear",
  "expectedParts": 4,
  "equalAreaTolerance": 0.1,
  "vertices": []
}
```

其余类型完整定义见仓库 `math-content/schema/level_schema.json`。

## 5. 反馈（feedback）结构

```json
{
  "successAnimation": "star_burst",
  "successAudio": "ding.mp3",
  "failureHint": "每一格放一个苹果试试",
  "successMessage": "太棒了！3 个苹果正好装满第一行"
}
```

## 6. JSON Schema 文件（用于 CI 校验）

提供标准 JSON Schema (Draft-07)，核心校验规则：

- `levelId` 正则：`^G[1-6]_U\d+_L\d+$`
- `stages` 非空数组，每个 stage 的 `type` 必须为枚举值
- 各 `config` 内必填字段校验

完整文件托管在 `math-content` 仓库 `/schema/level_schema.json`。