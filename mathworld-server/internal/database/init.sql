CREATE DATABASE IF NOT EXISTS mathworld CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE mathworld;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    mobile VARCHAR(20) NOT NULL COMMENT 'AES-256 encrypted phone',
    nickname VARCHAR(50) DEFAULT NULL,
    avatar_url VARCHAR(255) DEFAULT NULL,
    grade TINYINT UNSIGNED DEFAULT 1 COMMENT '1-6',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_mobile (mobile)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS level_records (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    level_id VARCHAR(50) NOT NULL COMMENT 'e.g. G1_U1_L1',
    attempt INT UNSIGNED NOT NULL DEFAULT 1,
    score INT UNSIGNED DEFAULT 0,
    stars INT UNSIGNED DEFAULT 0,
    thinking_scores JSON DEFAULT NULL COMMENT '思维维度得分',
    operation_log MEDIUMTEXT COMMENT '操作轨迹JSON',
    duration INT UNSIGNED DEFAULT 0 COMMENT 'seconds',
    completed_at DATETIME DEFAULT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_user_level (user_id, level_id),
    KEY idx_user_completed (user_id, completed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS operation_logs (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    level_id VARCHAR(50) NOT NULL,
    stage_id VARCHAR(20) DEFAULT NULL,
    action VARCHAR(50) NOT NULL,
    target_id VARCHAR(50) DEFAULT NULL,
    from_pos VARCHAR(50) DEFAULT NULL,
    to_pos VARCHAR(50) DEFAULT NULL,
    is_correct TINYINT(1) DEFAULT NULL,
    data JSON DEFAULT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_user_level (user_id, level_id),
    KEY idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS content_versions (
    version_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    platform ENUM('ios','android','web') NOT NULL,
    version_code VARCHAR(20) NOT NULL,
    manifest_url VARCHAR(255) NOT NULL,
    force_update TINYINT(1) DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (version_id),
    UNIQUE KEY uk_platform_ver (platform, version_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO content_versions (platform, version_code, manifest_url, force_update)
VALUES ('web', '1.0.0', 'https://cdn.mathworld.com/manifest.json', 0);