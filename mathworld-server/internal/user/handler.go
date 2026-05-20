package handler

import "net/http"

type Handler struct{}

func New() *Handler {
	return &Handler{}
}

func (h *Handler) RegisterRoutes(r *http.ServeMux) {
	r.HandleFunc("GET /api/v1/users/me", h.GetCurrentUser)
}

func (h *Handler) GetCurrentUser(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Write([]byte(`{"id": 1, "nickname": "小数学家"}`))
}