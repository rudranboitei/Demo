import words from "./voice-timing.json";

/** To change what is said, edit scripts/make-voice.py and run it again. */
export const voice = {
  src: "/audio/attention.mp3",
  words,
  durationSeconds: words[words.length - 1].at + 0.8,
  labels: { idle: "Tap to hear", silent: "Tap to hear", playing: "Stop", done: "Play again" },
  /** Heights of the equaliser tracks, in pixels. */
  bars: [30, 90, 150, 80, 120, 80, 30],
};
