"use client";

import {useEffect, useState} from "react";

const GIRL_NAME = "Farzona";
const LETTER = `Hi  ${GIRL_NAME}! I feel happy when I see you. Will you be my valentine and go on a date with me? 💖`;
const PLACE = ["☕ Cafe", "🎬 Movie Theater", "🌳 Park", "🍰 Dessert Shop"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
type Stage = "envelope" | "letter" | "plan" | "done";

function useTypewriter(text: string, active: boolean, speed = 40) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!active) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut((text.slice(0, i)));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, active, speed]);
  return out;
}

export default function Home() {
  const [stage, setStage] = useState<Stage>("envelope");
  const [opened, setOpened] = useState(false);
  const [noPos, setNoPos] = useState({x: 0, y: 0});
  const [yesScale, setYesScale] = useState(1);
  const [day, setDay] = useState("");
  const [time, setTime] = useState("18: 00");
  const [place, setPlace] = useState("");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const typed = useTypewriter(LETTER, stage === "letter");
  const typingDone = typed.length === LETTER.length;

  const openEnvelope = () => {
    setOpened(true);
    setTimeout(() => setStage("letter"), 800);
  };

  const dodge = () => {
    setNoPos({
      x: Math.random() * 160 - 80,
      y: Math.random() * 160 - 60,
    });
    setYesScale((s) => Math.min(s  + 0.15, 2));
  };

  const send = async () => {
    if (!day ||  !place) {
      setError("Please select day and place 🙈");
      return;
    }
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({day, time, place, note}),
      });
      if (!res.ok) throw new Error();
      setStage("done");
    }catch {
      setError("Failed to send try again later");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="wrap">
      {stage === "envelope" && (
        <div className="center">
          <div className={`envelope ${opened ? "open" : ""}`} onClick={openEnvelope}>
          <div className="flat" />
          <div className="heart">💌</div>
        </div>
        <p className="hint">I have a letter for you click to open 👆</p>
        </div>
      )}

      {stage === "letter" && (
        <div className="card">
          <h1 className="title">{GIRL_NAME}, letter for you 💌</h1>
          <p className="letter">{typed}</p>

          {typingDone && (
            <div className="buttons">
              <button
                className="btn yes"
                style={{ transform: `scale(${yesScale})`}}
                onClick={() => setStage("plan")}>Yes 💖</button>
                <button
                  className="btn no"
                  style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)`}}
                  onPointerEnter={dodge}
                  onClick={dodge}>No&apos;q</button>
            </div>
          )}
        </div>
      )}

      {stage === "plan" && (
        <div className="card">
          <h1 className="title">Amazing! 🥰</h1>
          <p className="sub">Let's arrange a date and place!</p>

          <p className="label">Day</p>
          <div className="chips">
            {DAYS.map((d) => (
              <button 
              key={d}
              className={`chip ${day === d ? "active" : ""}`}
              onClick={() => setDay(d)}>{d}</button>
            ))}
          </div>

          <p className="label">Time</p>
          <input
          className="input"
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)} />

          <p className="label">Place</p>
          <div className="chips">
            {PLACE.map((p) => (
              <button 
              key={p}
              className={`chip ${place === p ? "active" : ""}`}
              onClick={() => setPlace(p)}>{p}</button>
            ))}
          </div>

          <p className="label">Note (optional)</p>
          <textarea
          className="input"
          rows={2}
          maxLength={300}
          placeholder="Write a letter if you want..."
          value={note}
          onChange={(e) => setNote(e.target.value)} />

          {error && <p className="error">{error}</p>}

          <button className="btn yes full"
          onClick={send}
          disabled={sending}>
            {sending ? "Sending..." : "Send 💖"}
          </button>
        </div>
      )}

      {stage === "done" && (
        <div className="card center">
          <div className="big">🎉</div>
          <h1 className="title">Deal!</h1>
          <p className="sub">{day}, time {time}, {place}. 💖</p>
        </div>
      )}
    </main>
  );
}