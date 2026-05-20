# 运维手册

> 版本：1.0 | 更新：2026-05-20 | 适用：DevOps

## 1. 部署拓扑

| 组件 | 配置 |
|------|------|
| K8s 集群 | 3 个 Node |
| user-service | 3 副本 |
| content-service | 2 副本 |
| progress-service | 2 副本 |
| MySQL | 主从，1 主 2 从，半同步复制 |
| Redis | 哨兵模式，3 节点 |
| CDN | 阿里云 CDN，源站 OSS |

## 2. 日常操作

```bash
# 服务重启
kubectl rollout restart deployment/user-service

# 查看日志
kubectl logs -f deployment/user-service --tail=100

# 健康检查
curl https://api.mathworld.com/health
```

## 3. 故障处理 SOP

### 数据库连接池满

**现象**：服务日志大量 `too many connections`

**处理**：
1. 查看连接数：`show processlist;`
2. 杀掉空闲连接
3. 增加最大连接数配置

### Redis 内存溢出

**现象**：缓存大量失效

**处理**：
1. 执行 `redis-cli --bigkeys` 找出大 key
2. 调整过期策略
3. 临时扩容

### CDN 回源失败

**现象**：客户端下载资源 404

**处理**：
1. 检查 OSS 源文件是否存在
2. 刷新 CDN 缓存

## 4. 备份与恢复

- 数据库每日全量备份 + binlog 增量备份
- 恢复时先全量再应用增量
- 版本回滚：`kubectl rollout undo`

## 5. 监控指标

| 指标 | 告警阈值 |
|------|---------|
| API 响应时间 P95 | > 300ms |
| API 错误率 | > 1% |
| 内存使用率 | > 80% |
| CPU 使用率 | > 70% |
| 磁盘使用率 | > 85% |

监控工具：Prometheus + Grafana，告警通道：企业微信 / 钉钉。