# 关卡引擎接口文档 — C++ 引擎 (C API)

> 版本：2.0 | 更新：2026-05-20 | 适用：math-engine-core
>
> 引擎由 C++ 实现，运行在原生层。iOS (Metal) 和 Android (Skia) 通过 JNI 桥接调用本 C API。

## 1. 引擎生命周期

```c
// engine.h — 公开 C API（所有导出函数）

// 初始化引擎，传入关卡 JSON 字符串
// 返回 0 表示成功，-1 JSON 解析错误，-2 配置不完整
int engine_init(const char* json_config);

// 每帧步进，由原生 Display Link / Choreographer 驱动
// delta_time 单位秒；out_objects 输出渲染对象数组；out_count 输出数量
// 调用方自行分配 out_objects 内存（最大 kMaxObjects）
int engine_update(float delta_time, RenderObject* out_objects, int* out_count);

// 处理触摸事件
// obj_id 命中对象 ID（-1 表示无命中）；x, y 为坐标（归一化到设计尺寸）
// action: 0=down, 1=move, 2=up, 3=cancel
int engine_handle_touch(int obj_id, float x, float y, int action, TouchResponse* out);

// 获取关卡结果
int engine_get_result(LevelResult* out);

// 重置关卡
int engine_reset(void);

// 销毁引擎，释放所有资源
int engine_destroy(void);
```

## 2. 数据结构

### RenderObject

```c
typedef enum {
  RENDER_RECT = 0,
  RENDER_CIRCLE,
  RENDER_PATH,
  RENDER_TEXT,
  RENDER_IMAGE
} RenderType;

typedef struct {
  int id;
  RenderType type;
  float x, y;
  float width, height;
  float rotation;
  float opacity;
  char color_hex[8];
  char text[128];
  int z_order;
  int interactive;
  int anim_state;  // 0=idle, 1=bounce, 2=highlight, 3=disappear
} RenderObject;
```

### TouchAction (枚举值)

```c
#define TOUCH_DOWN   0
#define TOUCH_MOVE   1
#define TOUCH_UP     2
#define TOUCH_CANCEL 3
```

### TouchResponse

```c
typedef struct {
  int handled;
  int is_correct;
  int affected_object_ids[16];
  int affected_count;
  char feedback_animation[64];
  char feedback_text[256];
} TouchResponse;
```

### LevelResult

```c
typedef struct {
  int completed;
  int total_score;
  char thinking_scores_json[1024];  // JSON 字符串：{"数形结合":85,...}
  char action_logs_json[8192];      // JSON 数组：[{timestamp, action,...}]
} LevelResult;
```

## 3. 使用示例（iOS EngineBridge.mm）

```objc
// EngineBridge.mm — JNI 桥接封装
#import "engine.h"

- (void)loadLevel:(NSString *)jsonConfig {
    const char *json = [jsonConfig UTF8String];
    int ret = engine_init(json);
    if (ret != 0) {
        NSLog(@"引擎初始化失败: %d", ret);
        return;
    }
}

- (void)gameLoop:(CADisplayLink *)displayLink {
    float dt = displayLink.duration;
    RenderObject objects[256];
    int count = 0;
    engine_update(dt, objects, &count);
    [self.metalRenderer renderObjects:objects count:count];
}

- (TouchResponse)handleTouch:(int)objId x:(float)x y:(float)y action:(int)action {
    TouchResponse response;
    engine_handle_touch(objId, x, y, action, &response);
    return response;
}
```

## 4. 引擎子模块（C++）

| 模块 | 头文件 | 职责 |
|------|------|------|
| `ConfigParser` | `config_parser.h` | 关卡 JSON 解析 + Schema 校验 (nlohmann/json) |
| `SceneGraph` | `scene_graph.h` | 场景树 + RenderObject 管理体系 |
| `DragHandler` | `drag_handler.h` | 拖拽、点击、吸附事件系统 |
| `CollisionDetector` | `collision_detector.h` | AABB + 圆形 + 多边形碰撞检测 |
| `ExpressionEvaluator` | `expression_evaluator.h` | 数学表达式验证 |
| `AnimationSystem` | `animation_system.h` | 补间动画 + 帧动画驱动，60fps 管线 |
| `StateMachine` | `state_machine.h` | 关卡状态机 (intro→playing→feedback→complete) |
| `MindLogger` | `mind_logger.h` | 操作路径记录 + 思维数据采集 |

## 5. 错误码

| Code | 描述 |
|------|------|
| 0 | 成功 |
| -1 | JSON 解析错误 |
| -2 | 关卡配置不完整 |
| -3 | 渲染对象超出最大数量 |

完整接口定义见 `math-engine-core/src/engine.h`。