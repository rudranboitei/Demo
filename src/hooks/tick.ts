let context: AudioContext | undefined;

/** The short "snap" played on taps. Call only from a user gesture. */
export function tick() {
  context ??= new AudioContext();
  void context.resume().then(() => {
    if (!context) return;
    const time = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 920;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.05, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.07);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(time);
    oscillator.stop(time + 0.08);
  });
}
