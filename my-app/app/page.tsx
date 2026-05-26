"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("https://go-app-ucc8.onrender.com/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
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