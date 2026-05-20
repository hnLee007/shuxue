# API 接口详细文档

> 版本：1.0 | 更新：2026-05-20 | 适用：Go 后端服务

## 基础信息

| 项目 | 值 |
|------|-----|
| 基础 URL | `https://api.mathworld.com/v1` |
| 认证方式 | Bearer Token (`Authorization: Bearer {token}`) |
| 请求格式 | JSON |
| 响应格式 | `{ "code": 0, "message": "success", "data": { ... } }` |

## 通用错误码

| Code | 描述 |
|------|------|
| 0 | 成功 |
| 1001 | 参数错误 |
| 1002 | Token 过期或无效 |
| 1003 | 权限不足 |
| 2001 | 用户不存在 |
| 3001 | 关卡配置不存在 |
| 5000 | 服务器内部错误 |

---

## 1. 用户注册 / 登录

```
POST /auth/login
```

**请求体**：

```json
{
  "mobile": "13800138000",
  "code": "1234"
}
```

**响应 200**：

```json
{
  "code": 0,
  "data": {
    "token": "eyJhbGciOi...",
    "user": {
      "userId": 1001,
      "nickname": "小明",
      "avatar": "url",
      "grade": 2
    }
  }
}
```

---

## 2. 获取用户学习进度

```
GET /user/progress?userId=1001&grade=2
```

**响应 200**：

```json
{
  "code": 0,
  "data": {
    "completedLevels": ["G2_U1_L1", "G2_U1_L2"],
    "currentLevel": "G2_U1_L3",
    "thinkingRadar": {
      "数形结合": 75,
      "有序思考": 60
    }
  }
}
```

---

## 3. 获取内容清单（版本检查）

```
GET /content/manifest?platform=ios&currentVersion=1.0.1
```

**响应 200**：

```json
{
  "code": 0,
  "data": {
    "latestVersion": "1.0.2",
    "forceUpdate": false,
    "files": [
      {
        "path": "levels/grade2.json",
        "url": "https://cdn.mathworld.com/levels/grade2.json",
        "md5": "d41d8cd98f00b204e9800998ecf8427e"
      }
    ]
  }
}
```

---

## 4. 同步学习记录

```
POST /progress/sync
```

**请求体**：

```json
{
  "records": [
    {
      "levelId": "G2_U1_L3",
      "attempt": 2,
      "score": 85,
      "thinkingScores": { "数形结合": 80 },
      "operationLog": "[{\"action\":\"drag\",\"target\":\"apple1\"}]",
      "duration": 180,
      "completedAt": "2026-05-20T10:30:00Z"
    }
  ]
}
```

**响应 200**：

```json
{
  "code": 0,
  "data": { "savedCount": 1 }
}
```

---

## 5. 获取家长端报告

```
GET /report/parent?studentId=1001&period=week
```

**响应字段**：

| 字段 | 类型 | 描述 |
|------|------|------|
| `studyDuration` | number | 本周学习总时长（分钟） |
| `completedLevels` | number | 本周完成关卡数 |
| `thinkingTrend` | object | 六维度思维趋势数据 |
| `weakPoints` | string[] | 薄弱项建议列表 |

---

## 6. 接口汇总

| 方法 | 路径 | 说明 | 优先级 |
|------|------|------|--------|
| POST | `/auth/login` | 登录 | P0 |
| POST | `/auth/refresh` | 刷新 Token | P0 |
| GET | `/user/progress` | 用户进度 | P0 |
| GET | `/content/manifest` | 内容版本检查 | P0 |
| GET | `/content/level/:id` | 获取关卡配置 | P0 |
| POST | `/progress/sync` | 同步学习记录 | P0 |
| POST | `/assessment/submit` | 提交评估数据 | P1 |
| GET | `/assessment/report/:userId` | 获取评估报告 | P1 |
| GET | `/report/parent` | 家长端报告 | P2 |
| POST | `/notification/send` | 发送通知 | P2 |
| GET | `/teacher/class/:id` | 教师班级管理 | P3 |

> 完整 Swagger 文档托管于 `https://api.mathworld.com/swagger/`，可直接导入 Postman。