"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("https://go-app-ucc8.onrender.com/jobs")
      .then((res) => {
        console.log("レスポンス:", res);
        return res.json();
      })
      .then((data) => {
        console.log("データ:", data);
        setJobs(data);
      })
      .catch((err) => {
        console.error("エラー:", err);
      });
  }, []);

  const apply = async (jobId: number) => {
    await fetch("https://go-app-ucc8.onrender.com/apply", {
      method: "POST",
    });

    alert(`案件ID ${jobId} に応募しました`);
  };

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>案件一覧</h1>

      {jobs.length === 0 && <p>読み込み中 or データなし</p>}

      {jobs.map((job: any) => (
        <div
          key={job.id}
          style={{
            marginBottom: "15px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <h2>{job.title}</h2>
          <p>{job.price}円</p>

          <button onClick={() => apply(job.id)}>
            応募する
          </button>
        </div>
      ))}
    </main>
  );
}