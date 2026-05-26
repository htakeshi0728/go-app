package main

import (
    "encoding/json"
    "log"
    "net/http"
    "os"
)

type Job struct {
    ID    int    `json:"id"`
    Title string `json:"title"`
    Price int    `json:"price"`
}

func main() {
    port := os.Getenv("PORT")
    if port == "" {
        port = "8080"
    }

    mux := http.NewServeMux()

    mux.HandleFunc("/jobs", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Access-Control-Allow-Origin", "*")

        jobs := []Job{
            {ID: 1, Title: "バナー制作", Price: 5000},
            {ID: 2, Title: "LPデザイン", Price: 20000},
        }

        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(jobs)
    })

    mux.HandleFunc("/apply", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Access-Control-Allow-Origin", "*")

        if r.Method != http.MethodPost {
            w.WriteHeader(http.StatusMethodNotAllowed)
            return
        }

        w.Write([]byte("応募完了"))
    })

    // ← これが超重要（サーバー起動）
    log.Printf("Server running on :%s", port)
    log.Fatal(http.ListenAndServe(":"+port, mux))
}