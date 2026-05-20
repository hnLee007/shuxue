# 数据库设计文档（完整 DDL）

> 版本：1.0 | 更新：2026-05-20 | 适用：MySQL 8.0+ + Redis

## 1. 表结构

### 1.1 users — 用户表

```sql
CREATE TABLE `users` (
  `user_id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `mobile` VARCHAR(20) NOT NULL COMMENT '加密手机号',
  `nickname` VARCHAR(50) DEFAULT NULL,
  `avatar_url` VARCHAR(200) DEFAULT NULL,
  `grade` TINYINT UNSIGNED DEFAULT 1 COMMENT '1-6',
  `parent_id` BIGINT UNSIGNED DEFAULT NULL COMMENT '绑定家长用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uk_mobile` (`mobile`),
  KEY `idx_parent` (`parent_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 1.2 learning_records — 学习记录表

```sql
CREATE TABLE `learning_records` (
  `record_id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `level_id` VARCHAR(20) NOT NULL,
  `attempt` INT UNSIGNED NOT NULL DEFAULT 1,
  `score` INT UNSIGNED DEFAULT 0,
  `thinking_scores` JSON DEFAULT NULL COMMENT '思维维度得分',
  `operation_log` MEDIUMTEXT COMMENT '操作轨迹JSON',
  `duration` INT UNSIGNED DEFAULT 0 COMMENT '秒',
  `completed_at` DATETIME DEFAULT NULL,
  PRIMARY KEY (`record_id`),
  KEY `idx_user_level` (`user_id`, `level_id`),
  KEY `idx_completed` (`user_id`, `completed_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 1.3 content_versions — 内容版本表

```sql
CREATE TABLE `content_versions` (
  `version_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `platform` ENUM('ios', 'android') NOT NULL,
  `version_code` VARCHAR(20) NOT NULL,
  `manifest_url` VARCHAR(200) NOT NULL,
  `force_update` TINYINT(1) DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`version_id`),
  UNIQUE KEY `uk_platform_ver` (`platform`, `version_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 1.4 扩展表（按需添加）

| 表名 | 用途 |
|------|------|
| `orders` | 订单 / 内购记录 |
| `reports` | 学习报告快照 |
| `classes` | 班级管理（教师端） |
| `notifications` | 推送消息记录 |

## 2. 索引策略

- 学习记录按 `(user_id, completed_at)` 索引，支持查询周报 / 月报
- 用户手机号唯一索引，支持登录查询
- JSON 字段不建索引，思维分数如需查询可迁移到单独列
- 关卡 ID 格式固定（如 `G2_U3_L1`），使用前缀索引优化

## 3. Redis 缓存设计

| Key | 类型 | TTL | 说明 |
|-----|------|-----|------|
| `token:{userId}` | String | 7 天 | 用户会话 Token |
| `level_config:{levelId}` | String (JSON) | 1 小时 | 热门关卡配置缓存 |
| `user_progress:{userId}` | Hash | 永久 | 用户各年级进度 |
| `rank:week` | Sorted Set | 7 天 | 周排行榜，member=userId，score=积分 |

## 4. 数据安全

| 策略 | 说明 |
|------|------|
| 手机号加密 | AES-256 加密存储 |
| 密码哈希 | bcrypt |
| 连接加密 | MySQL SSL 连接 |
| 备份 | 每日全量备份 + binlog 增量，保留 30 天 |