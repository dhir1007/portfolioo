import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

interface Props {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}

export default function TextScramble({ text, className = "", delay = 0, speed = 40 }: Props) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const frameRef = useRef(0);
  const resolvedRef = useRef(0);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    resolvedRef.current = 0;
    const len = text.length;

    const tick = () => {
      const resolved = resolvedRef.current;
      let result = "";

      for (let i = 0; i < len; i++) {
        if (text[i] === " ") {
          result += " ";
        } else if (i < resolved) {
          result += text[i];
        } else {
          result += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayed(result);

      if (resolved < len) {
        resolvedRef.current += 0.5;
        frameRef.current = window.setTimeout(tick, speed);
      } else {
        setDisplayed(text);
      }
    };

    tick();
    return () => window.clearTimeout(frameRef.current);
  }, [started, text, speed]);

  if (!started) return <span className={className}>&nbsp;</span>;

  return (
    <span className={className}>
      {displayed.split("").map((char, i) => (
        <span
          key={i}
          className={i < resolvedRef.current ? "" : "opacity-40"}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
