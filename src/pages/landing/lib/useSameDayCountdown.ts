import { useEffect, useState } from 'react';

// Counts down to the real same-day dispatch cutoff (4:30 PM Juba time, the
// end of our operating hours). This is deliberately an honest deadline rather
// than a fake "offer expires" timer — an order placed before the cutoff really
// does go out with today's riders, and one placed after really does wait for
// tomorrow. Fake timers that reset on refresh train customers to distrust
// every other claim on the page.
//
// Juba is UTC+2 year-round (no DST), so the cutoff is computed against a fixed
// offset instead of the visitor's local clock — a customer browsing from
// abroad still sees the true Juba dispatch deadline.

const JUBA_UTC_OFFSET_HOURS = 2;
const CUTOFF_HOUR = 16; // 16:30 Juba time
const CUTOFF_MINUTE = 30;

export interface CountdownState {
  hours: number;
  minutes: number;
  seconds: number;
  /** False once today's cutoff has passed — orders now ship the next morning. */
  isBeforeCutoff: boolean;
}

function computeState(): CountdownState {
  const now = new Date();

  // Current time expressed in Juba's timezone.
  const jubaNow = new Date(now.getTime() + (JUBA_UTC_OFFSET_HOURS * 60 + now.getTimezoneOffset()) * 60_000);

  const cutoff = new Date(jubaNow);
  cutoff.setHours(CUTOFF_HOUR, CUTOFF_MINUTE, 0, 0);

  let msRemaining = cutoff.getTime() - jubaNow.getTime();
  const isBeforeCutoff = msRemaining > 0;

  if (!isBeforeCutoff) {
    // Past today's cutoff — count down to tomorrow's dispatch window instead.
    cutoff.setDate(cutoff.getDate() + 1);
    msRemaining = cutoff.getTime() - jubaNow.getTime();
  }

  const totalSeconds = Math.max(0, Math.floor(msRemaining / 1000));

  return {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isBeforeCutoff,
  };
}

export function useSameDayCountdown(): CountdownState {
  const [state, setState] = useState<CountdownState>(computeState);

  useEffect(() => {
    const id = setInterval(() => setState(computeState()), 1000);
    return () => clearInterval(id);
  }, []);

  return state;
}
