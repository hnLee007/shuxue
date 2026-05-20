# 数据埋点与日志规范

> 版本：1.0 | 更新：2026-05-20 | 适用：全平台

## 1. 埋点事件清单

| 事件名 | 触发时机 | 必传参数 |
|--------|---------|---------|
| `page_view` | 页面展示 | `page_name`, `from_page` |
| `level_start` | 关卡开始 | `level_id`, `grade`, `unit` |
| `level_complete` | 关卡完成 | `level_id`, `score`, `duration`, `thinking_scores` |
| `level_quit` | 中途退出 | `level_id`, `progress_percent` |
| `interaction_drag` | 拖拽操作 | `object_id`, `from_pos`, `to_pos`, `correct` |
| `interaction_cut` | 切割操作 | `shape`, `parts_created` |
| `error_occur` | 回答错误 | `level_id`, `stage_id`, `error_type` |
| `animation_trigger` | 动画播放 | `animation_name`, `trigger` |

## 2. 上报方式

- 客户端缓存最多 20 条事件
- 每 30 秒或进入后台时批量上报
- 上报失败本地存储，下次启动补报
- 隐私：不采集具体文字输入、不采集设备 ID（使用用户 ID 关联）

## 3. 日志规范

### 级别定义

| 级别 | 用途 | 示例 |
|------|------|------|
| DEBUG | 开发调试 | Canvas 渲染帧耗时 |
| INFO | 关键节点 | 关卡加载成功 |
| WARN | 非预期但可恢复 | 网络请求重试 |
| ERROR | 异常 | JSON 解析失败 |

### 格式

```
[时间] [级别] [traceId] [模块] 消息
```

**示例**：

```
2026-05-20 10:30:01.123 INFO trace_abc123 Engine level G2_U3_L2 load success
```

### 全链路追踪

- 客户端生成 `traceId`，所有请求携带 `X-Trace-Id` header
- 服务端透传 `traceId` 到日志
- 通过 ELK (Elasticsearch + Logstash + Kibana) 集中查询

### 安全约束

| 禁止 | 说明 |
|------|------|
| 打印手机号 | 脱敏为 `138****8000` |
| 打印 Token | 仅打印前 8 位 |
| 打印完整操作日志 | 生产环境关闭 DEBUG 级别 |