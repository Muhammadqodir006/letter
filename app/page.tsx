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
}