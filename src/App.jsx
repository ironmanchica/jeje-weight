import React, { useEffect, useMemo, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { Download, Plus } from "lucide-react";
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

const initialEntries = [
  { date: "2021-09-22", time: "", weight: 5.8, method: "", note: "" },
  { date: "2021-09-28", time: "", weight: 6.1, method: "", note: "" },
  { date: "2022-01-17", time: "", weight: 6.4, method: "", note: "" },
  { date: "2022-04-12", time: "", weight: 6.4, method: "", note: "" },
  { date: "2023-04-08", time: "", weight: 6.5, method: "병원", note: "병원 측정" },
  { date: "2025-02-14", time: "", weight: 5.5, method: "", note: "" },
  { date: "2025-09-02", time: "", weight: 5.7, method: "", note: "" },
  { date: "2025-09-15", time: "", weight: 5.9, method: "", note: "" },
  { date: "2025-12-07", time: "", weight: 5.7, method: "", note: "" },
  { date: "2026-02-11", time: "", weight: 5.6, method: "", note: "" },
  { date: "2026-03-14", time: "", weight: 6.3, method: "", note: "" },
  { date: "2026-03-20", time: "", weight: 5.85, method: "", note: "5.8~5.9kg 중간값" },
  { date: "2026-03-22", time: "", weight: 5.6, method: "병원", note: "1차 천자 후 병원에서 측정" },
  { date: "2026-03-24", time: "", weight: 5.8, method: "인간 체중계", note: "" },
  { date: "2026-03-25", time: "", weight: 5.8, method: "인간 체중계", note: "" },
  { date: "2026-03-27", time: "", weight: 5.8, method: "인간이랑 같이", note: "" },
  { date: "2026-03-27", time: "", weight: 5.3, method: "병원", note: "2차 천자 후 병원에서 측정" },
  { date: "2026-04-01", time: "", weight: 5.2, method: "", note: "" },
  { date: "2026-04-02", time: "", weight: 5.3, method: "", note: "" },
  { date: "2026-04-06", time: "", weight: 5.8, method: "", note: "" },
  { date: "2026-04-09", time: "", weight: 6.0, method: "", note: "" },
  { date: "2026-04-10", time: "", weight: 6.09, method: "", note: "" },
  { date: "2026-04-11", time: "", weight: 6.16, method: "", note: "" },
  { date: "2026-04-12", time: "", weight: 6.18, method: "", note: "" },
  { date: "2026-04-12", time: "", weight: 5.28, method: "병원", note: "3차 천자 후 병원에서 측정" },
  { date: "2026-04-13", time: "", weight: 5.47, method: "", note: "" },
  { date: "2026-04-14", time: "아침", weight: 5.51, method: "", note: "" },
  { date: "2026-04-14", time: "저녁", weight: 5.46, method: "", note: "" },
  { date: "2026-04-15", time: "낮", weight: 5.55, method: "", note: "기침" },
  { date: "2026-04-16", time: "아침", weight: 5.59, method: "", note: "" },
  { date: "2026-04-16", time: "밤 11시반", weight: 5.62, method: "", note: "" },
  { date: "2026-04-17", time: "낮 2시", weight: 5.666, method: "", note: "" },
  { date: "2026-04-18", time: "오전 5시", weight: 5.684, method: "", note: "기침" },
  { date: "2026-04-19", time: "오전 7시", weight: 5.78, method: "", note: "기침" },
  { date: "2026-04-20", time: "오전 7시", weight: 5.82, method: "", note: "기침" },
  { date: "2026-04-21", time: "오전 7시", weight: 5.888, method: "", note: "기침" },
  { date: "2026-04-22", time: "오전 5시", weight: 5.946, method: "", note: "기침" },
  { date: "2026-04-23", time: "오전 7시", weight: 6.01, method: "", note: "기침" },
  { date: "2026-04-24", time: "오전 8시", weight: 6.06, method: "", note: "기침" },
  { date: "2026-04-25", time: "오전 8시", weight: 6.08, method: "", note: "기침" },
  { date: "2026-04-26", time: "오전 6시", weight: 6.22, method: "", note: "기침" },
  { date: "2026-04-26", time: "천자 후", weight: 5.25, method: "병원", note: "4차 천자 후" },
  { date: "2026-04-26", time: "낮 1시", weight: 5.246, method: "", note: "" },
  { date: "2026-04-27", time: "오전 7시반", weight: 5.424, method: "", note: "" },
  { date: "2026-04-28", time: "오전 6시", weight: 5.548, method: "", note: "기침" },
  { date: "2026-04-29", time: "오전 8시", weight: 5.71, method: "", note: "" },
  { date: "2026-04-29", time: "오후 5시", weight: null, method: "", note: "기침 ㅜ" },
  { date: "2026-04-30", time: "오전 7시", weight: 5.704, method: "", note: "" },
  { date: "2026-05-01", time: "오전 7시", weight: 5.682, method: "", note: "" },
  { date: "2026-05-02", time: "오전 7시", weight: 5.792, method: "", note: "" },
  { date: "2026-05-03", time: "오전 8시", weight: 5.94, method: "", note: "" },
  { date: "2026-05-04", time: "오전 8시", weight: 6.032, method: "", note: "" },
  { date: "2026-05-05", time: "오전 8시", weight: 6.174, method: "", note: "" },
  { date: "2026-05-06", time: "오전 8시", weight: 6.238, method: "", note: "" },
  { date: "2026-05-07", time: "오전 6시", weight: 6.224, method: "", note: "" },
  { date: "2026-05-07", time: "오전 10시", weight: 6.252, method: "", note: "" },
  { date: "2026-05-07", time: "저녁 7시반", weight: 5.224, method: "병원", note: "5차 천자 후" },
  { date: "2026-05-08", time: "오전 8시", weight: 5.334, method: "", note: "" },
  { date: "2026-05-08", time: "저녁 8시반", weight: 5.392, method: "", note: "" },
  { date: "2026-05-09", time: "오전 7시", weight: 5.456, method: "", note: "" },
  { date: "2026-05-10", time: "오전 8시", weight: 5.488, method: "", note: "" },
  { date: "2026-05-11", time: "오전 7시", weight: 5.578, method: "", note: "" },
  { date: "2026-05-12", time: "오전 8시", weight: 5.564, method: "", note: "" },
  { date: "2026-05-13", time: "오전 7시", weight: 5.602, method: "", note: "" },
];

function formatKg(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  return `${Number(value).toFixed(3).replace(/0+$/, "").replace(/\.$/, "")}kg`;
}

function timeOrder(time = "") {
  if (time.includes("아침") || time.includes("오전")) return 0.25;
  if (time.includes("낮")) return 0.5;
  if (time.includes("천자")) return 0.6;
  if (time.includes("오후") || time.includes("저녁") || time.includes("밤")) return 0.75;
  return 0.1;
}

function sortEntries(a, b) {
  return new Date(a.date).getTime() + timeOrder(a.time) - (new Date(b.date).getTime() + timeOrder(b.time));
}

function downloadCsv(rows) {
  const header = ["date", "time", "weight_kg", "method", "note"];
  const csvRows = rows.map((row) => [row.date, row.time, row.weight ?? "", row.method, row.note].map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","));
  const csv = [header.join(","), ...csvRows].join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "jeje_weight_log.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const today = new Date().toISOString().slice(0, 10);
  const [entries, setEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [form, setForm] = useState({ date: today, time: "오전 8시", weight: "", method: "", note: "" });

  useEffect(() => {
    const q = query(collection(db, "weights"), orderBy("date", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const firebaseEntries = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));
      setEntries(firebaseEntries);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const sorted = useMemo(() => [...entries].sort(sortEntries), [entries]);
  const chartData = sorted
    .filter((entry) => typeof entry.weight === "number")
    .map((entry, index) => ({ ...entry, index: index + 1, label: `${entry.date} ${entry.time}` }));

  const latest = chartData.at(-1);
  const previousDateEntry = [...chartData].reverse().find((entry) => entry.date !== latest?.date);
  const diff = latest && previousDateEntry ? latest.weight - previousDateEntry.weight : 0;
  const latestTapEntry = [...sorted]
    .reverse()
    .find((entry) => entry.note?.includes("천자") || entry.time?.includes("천자"));

  const peakDates = useMemo(() => {
    const dates = new Set();
    for (let i = 1; i < chartData.length - 1; i += 1) {
      const prev = chartData[i - 1];
      const cur = chartData[i];
      const next = chartData[i + 1];
      if (cur.weight > prev.weight && cur.weight > next.weight) {
        dates.add(cur.date);
      }
    }
    return dates;
  }, [chartData]);

  async function addEntry() {
    if (!form.date) return alert("날짜를 입력해 주세요.");
    if (!form.weight) return alert("체중을 입력해 주세요.");

    await addDoc(collection(db, "weights"), {
      date: form.date,
      time: form.time,
      weight: Number(form.weight),
      method: form.method,
      note: form.note,
      createdAt: serverTimestamp(),
    });

    setForm({ date: today, time: "오전 8시", weight: "", method: "", note: "" });
  }

  async function deleteEntry(targetIndex) {
    if (!confirm("이 기록을 삭제할까요?")) return;
    const reversed = [...sorted].reverse();
    const target = reversed[targetIndex];
    if (!target?.id) return alert("Firebase에 저장된 기록만 삭제할 수 있습니다.");
    await deleteDoc(doc(db, "weights", target.id));
  }

  async function uploadInitialEntries() {
    if (!confirm("초기 기록 전체를 Firebase에 올릴까요? 이미 올린 적이 있다면 중복됩니다.")) return;
    await Promise.all(
      initialEntries.map((entry) =>
        addDoc(collection(db, "weights"), {
          ...entry,
          createdAt: serverTimestamp(),
        })
      )
    );
    alert("초기 기록을 Firebase에 올렸습니다.");
  }

  function toggleWord(word) {
    const hasWord = form.note.includes(word);
    setForm({ ...form, note: hasWord ? form.note.replace(word, "").replace(/\s+/g, " ").trim() : `${form.note} ${word}`.trim() });
  }

  return (
    <>
      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        * { box-sizing: border-box; }
        body { margin: 0; background: #f7f1e8; color: #2c2722; font-family: Pretendard, system-ui, -apple-system, BlinkMacSystemFont, sans-serif; }
        button, input, textarea, h1, h2, h3, p, span, strong, table, th, td, svg, .recharts-wrapper, .recharts-text { font-family: Pretendard, system-ui, -apple-system, BlinkMacSystemFont, sans-serif !important; }
        button, input, textarea { font-family: inherit; }
        .page { width: min(1120px, 100%); margin: 0 auto; padding: 28px 18px 56px; }
        .hero { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; padding: 24px; border-radius: 30px; background: linear-gradient(135deg, #fffaf3, #eadbc8); box-shadow: 0 18px 42px rgba(84, 62, 35, .1); }
        .eyebrow { margin: 0 0 8px; color: #9a7551; font-weight: 800; font-size: 14px; }
        h1 { margin: 0; font-size: clamp(34px, 8vw, 68px); line-height: .95; letter-spacing: -0.065em; }
        h2 { margin: 0 0 16px; font-size: 21px; letter-spacing: -0.03em; }
        .description { margin: 12px 0 0; color: #6f6257; line-height: 1.55; }
        .button { border: 0; border-radius: 18px; background: #2c2722; color: white; padding: 14px 18px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; min-height: 48px; box-shadow: 0 10px 20px rgba(44,39,34,.16); }
        .secondary { background: white; color: #2c2722; }
        .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 16px 0; }
        .card, .panel { background: rgba(255,255,255,.82); border: 1px solid rgba(96,75,52,.1); border-radius: 26px; box-shadow: 0 12px 30px rgba(84,62,35,.07); }
        .card { padding: 18px; }
        .card span { display: block; color: #85786c; font-size: 13px; margin-bottom: 8px; font-weight: 700; }
        .card strong { font-size: clamp(22px, 5vw, 34px); letter-spacing: -0.04em; }
        .panel { padding: 20px; margin-top: 16px; }
        .chartBox { height: 360px; }
        .hint { color: #817469; font-size: 13px; line-height: 1.5; }
        .formGrid { display: grid; grid-template-columns: 1.1fr 1fr 1fr 1fr; gap: 10px; }
        input, textarea { width: 100%; border: 1px solid #ded2c4; background: #fffdf9; border-radius: 16px; padding: 14px 15px; font-size: 16px; outline: none; }
        input:focus, textarea:focus { border-color: #9a7551; box-shadow: 0 0 0 4px rgba(154,117,81,.13); }
        textarea { min-height: 92px; resize: vertical; margin-top: 10px; }
        .quickButtons { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
        .chip { border: 1px solid #d8c7b4; background: #fffdf9; color: #51463c; border-radius: 999px; padding: 10px 14px; font-weight: 800; cursor: pointer; }
        .chip.active { background: #8a6241; color: white; border-color: #8a6241; }
        .tableWrap { overflow-x: auto; border-radius: 20px; border: 1px solid #eadfD3; }
        table { width: 100%; border-collapse: collapse; min-width: 760px; background: #fffdf9; }
        th, td { padding: 13px 14px; border-bottom: 1px solid #efe6dc; text-align: left; font-size: 14px; }
        th { background: #f1e6d8; color: #6f6257; font-weight: 900; }
        .weightCell { font-weight: 900; text-align: right; white-space: nowrap; }
        .delete { border: 0; background: #f1e6d8; color: #6b5442; border-radius: 999px; padding: 7px 10px; cursor: pointer; font-weight: 800; }
        .syncNote { margin-top: 10px; padding: 14px 16px; border-radius: 18px; background: #fff8ee; color: #746759; font-size: 14px; line-height: 1.55; }
        @media (max-width: 760px) {
          .page { padding: 14px 12px 36px; }
          .hero { display: block; padding: 20px; border-radius: 24px; }
          .hero .button { width: 100%; margin-top: 18px; }
          .cards { grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .card { padding: 15px; border-radius: 22px; }
          .panel { padding: 16px; border-radius: 24px; }
          .chartBox { height: 300px; margin-left: -10px; }
          .formGrid { grid-template-columns: 1fr; }
          .button { width: 100%; }
          th, td { padding: 11px 12px; }
        }
      `}</style>
      <main className="page">
        <section className="hero">
          <div>
            <p className="eyebrow">제제 몸무게 기록</p>
            <h1>제제 체중 트래커</h1>
            <p className="description">체중, 측정 시간, 기침, 천자 후 변화까지 빠르게 기록합니다.</p>
          </div>
          <button className="button secondary" onClick={() => downloadCsv(sorted)}><Download size={18} /> CSV 저장</button>
        </section>

        <section className="cards">
          <div className="card"><span>최근 체중</span><strong>{formatKg(latest?.weight)}</strong></div>
          <div className="card"><span>전날 대비</span><strong>{diff >= 0 ? "+" : ""}{diff.toFixed(3)}kg</strong></div>
          <div className="card"><span>최근 천자일</span><strong>{latestTapEntry?.date ?? "-"}</strong></div>
          <div className="card"><span>천자 관련</span><strong>{entries.filter((e) => e.note?.includes("천자") || e.time?.includes("천자")).length}회</strong></div>
        </section>

        <section className="panel">
          <h2>체중 추이</h2>
          <div className="chartBox">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  interval={0}
                  tickFormatter={(date) => peakDates.has(date) ? date.slice(5).replace("-", ".") : ""}
                  tick={{ fontSize: 12, fill: "#7b6b5c" }}
                  minTickGap={8}
                />
                <YAxis domain={[5.0, 6.6]} tickFormatter={(value) => `${value}kg`} />
                <Tooltip formatter={(value) => [`${value}kg`, "체중"]} labelFormatter={(label) => label} />
                <ReferenceLine y={6.0} strokeDasharray="4 4" label="6.0kg" />
                <Line type="monotone" dataKey="weight" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="hint">범위로 적힌 5.8~5.9kg 기록은 중간값 5.85kg로 넣었습니다.</p>
        </section>

        <section className="panel">
          <h2>오늘 기록 추가</h2>
          <div className="formGrid">
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            <input placeholder="시간 예: 오전 8시" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
            <input type="number" step="0.001" placeholder="체중 kg" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
            <input placeholder="측정 방식" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} />
          </div>
          <div className="quickButtons">
            <button className={form.note.includes("기침") ? "chip active" : "chip"} onClick={() => toggleWord("기침")}>기침</button>
            <button className={form.note.includes("천자") ? "chip active" : "chip"} onClick={() => toggleWord("천자 후")}>천자 후</button>
            <button className={form.method === "병원" ? "chip active" : "chip"} onClick={() => setForm({ ...form, method: form.method === "병원" ? "" : "병원" })}>병원 측정</button>
          </div>
          <textarea placeholder="추가 메모 예: 식욕 좋음 / 약 복용 / 컨디션" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          <button className="button" onClick={addEntry}><Plus size={18} /> 기록 추가</button>
          <div className="syncNote">
            {isLoading ? "Firebase에서 기록을 불러오는 중입니다." : "현재 기록은 Firebase에 저장됩니다. 같은 Firebase 프로젝트를 쓰면 폰/PC에서 같은 기록을 볼 수 있습니다."}
            {entries.length === 0 && !isLoading && (
              <button className="button" style={{ marginTop: 12 }} onClick={uploadInitialEntries}>초기 기록 Firebase에 올리기</button>
            )}
          </div>
        </section>

        <section className="panel">
          <h2>전체 기록</h2>
          <div className="tableWrap">
            <table>
              <thead><tr><th>날짜</th><th>시간</th><th>체중</th><th>측정 방식</th><th>메모</th><th></th></tr></thead>
              <tbody>
                {[...sorted].reverse().map((entry, index) => (
                  <tr key={`${entry.date}-${entry.time}-${entry.weight}-${index}`}>
                    <td>{entry.date}</td><td>{entry.time}</td><td className="weightCell">{formatKg(entry.weight)}</td><td>{entry.method}</td><td>{entry.note}</td>
                    <td><button className="delete" onClick={() => deleteEntry(index)}>삭제</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
