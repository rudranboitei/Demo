import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A pulley-wheel click, synthesised so there is no audio file to load.
 * Browsers only allow sound after a click, tap or key press; scrolling alone does not count.
 */
export function useWheelSound() {
  const context = useRef<AudioContext | null>(null);
  const noise = useRef<AudioBuffer | null>(null);
  const last = useRef(0);
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(true);

  const unlock = useCallback(() => {
    if (!context.current) {
      const audio = new AudioContext();
      const buffer = audio.createBuffer(1, audio.sampleRate * 0.03, audio.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
      audio.onstatechange = () => setReady(audio.state === "running");
      context.current = audio;
      noise.current = buffer;
    }
    void context.current.resume().then(() => setReady(context.current?.state === "running"));
  }, []);

  useEffect(() => {
    const events = ["pointerup", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, unlock));
    return () => {
      events.forEach((name) => window.removeEventListener(name, unlock));
      void context.current?.close();
      context.current = null;
    };
  }, [unlock]);

  /** `strong` is the heavier clunk when a photo reaches the middle. */
  const roll = useCallback(
    (strong: boolean) => {
      const audio = context.current;
      if (!enabled || !audio || audio.state !== "running" || audio.currentTime - last.current < 0.045) return;
      const time = audio.currentTime;
      last.current = time;

      const click = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const clickGain = audio.createGain();
      click.buffer = noise.current;
      filter.type = "bandpass";
      filter.frequency.value = strong ? 1300 : 2100 + Math.random() * 300;
      filter.Q.value = 3;
      clickGain.gain.value = strong ? 0.3 : 0.16;
      click.connect(filter).connect(clickGain).connect(audio.destination);
      click.start(time);

      const body = audio.createOscillator();
      const bodyGain = audio.createGain();
      body.type = "triangle";
      body.frequency.setValueAtTime(strong ? 190 : 140, time);
      body.frequency.exponentialRampToValueAtTime(70, time + 0.06);
      bodyGain.gain.setValueAtTime(strong ? 0.09 : 0.035, time);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.07);
      body.connect(bodyGain).connect(audio.destination);
      body.start(time);
      body.stop(time + 0.08);
    },
    [enabled],
  );

  const on = ready && enabled;
  const toggle = () => {
    unlock();
    setEnabled(!on);
  };

  return { on, toggle, roll };
}
