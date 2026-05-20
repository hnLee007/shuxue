package model

import "time"

type User struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Nickname  string    `gorm:"size:50" json:"nickname"`
	Avatar    string    `gorm:"size:255" json:"avatar"`
	Grade     int       `gorm:"default:1" json:"grade"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type LevelRecord struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	UserID    uint      `gorm:"index" json:"user_id"`
	LevelID   string    `gorm:"size:50;index" json:"level_id"`
	Score     int       `json:"score"`
	Stars     int       `json:"stars"`
	TimeSpent int       `json:"time_spent"`
	Attempts  int       `gorm:"default:1" json:"attempts"`
	CreatedAt time.Time `json:"created_at"`
}

type OperationLog struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	UserID    uint      `gorm:"index" json:"user_id"`
	LevelID   string    `gorm:"size:50" json:"level_id"`
	Action    string    `gorm:"size:50" json:"action"`
	TargetID  string    `gorm:"size:50" json:"target_id"`
	Data      string    `gorm:"type:text" json:"data"`
	CreatedAt time.Time `json:"created_at"`
}