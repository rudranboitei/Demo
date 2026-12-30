import { useCallback, useEffect, useRef, useState } from "react";

export type VoiceStatus = "idle" | "silent" | "playing" | "done";

/**
 * Plays a clip and reports its position. If the browser blocks sound before the
 * first tap, the captions still run, silently.
 */
export function useVoice(src: string, durationSeconds: number) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const run = useRef(0);
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [time, setTime] = useState(0);
  const [frame, setFrame] = useState(0);

  const halt = useCallback(() => {
    run.current += 1;
    clearInterval(timer.current);
    audio.current?.pause();
  }, []);

  const stop = useCallback(() => {
    halt();
    setTime(durationSeconds);
    setStatus((current) => (current === "idle" ? current : "done"));
  }, [halt, durationSeconds]);

  const play = useCallback(async () => {
    halt();
    const id = run.current;
    const clip = (audio.current ??= new Audio(src));
    clip.currentTime = 0;
    const audible = await clip.play().then(() => true, () => false);
    if (id !== run.current) return;

    const startedAt = performance.now();
    setTime(0);
    setStatus(audible ? "playing" : "silent");
    timer.current = setInterval(() => {
      const now = audible ? clip.currentTime : (performance.now() - startedAt) / 1000;
      setTime(now);
      setFrame((n) => n + 1);
      if (clip.ended && audible) stop();
      else if (now >= durationSeconds) stop();
    }, 150);
  }, [src, durationSeconds, halt, stop]);

  useEffect(() => halt, [halt]);

  const active = status === "playing" || status === "silent";
  return { status, active, time, frame, play, stop };
}
