export const LAUNCH_TIME = new Date("2026-12-28T09:00:00+03:00");

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export function getCountdownParts(
  target: number | Date,
  now = Date.now(),
): CountdownParts {
  const targetMs = target instanceof Date ? target.getTime() : target;
  const totalSeconds = Math.max(0, Math.floor((targetMs - now) / 1000));
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}
