import type { Trip, TripCardModel, TripStop } from "@/types/trips";

const DAY_MS = 24 * 60 * 60 * 1000;
/** Keep the "trip complete" card on Home this long after the last day. */
const COMPLETED_GRACE_DAYS = 1;
/** Show upcoming trips this many days ahead. */
const UPCOMING_WINDOW_DAYS = 14;

function localMidnight(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function parseLocalDate(ymd: string) {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Picks what the Home trip card should show right now.
 * Returns null when the card should be hidden.
 */
export function getTripCardModel(
  trip: Trip | null | undefined,
  now: Date = new Date(),
): TripCardModel | null {
  if (!trip || trip.days.length === 0) return null;

  const totalDays = trip.days.length;
  const base = { tripName: trip.name, totalDays };
  const dayIndex = Math.round(
    (localMidnight(now).getTime() - parseLocalDate(trip.startDate).getTime()) /
      DAY_MS,
  );

  const firstStop = trip.days.flatMap((d) => d.stops)[0];

  if (dayIndex < 0) {
    const startsInDays = -dayIndex;
    if (startsInDays > UPCOMING_WINDOW_DAYS || !firstStop) return null;
    return {
      kind: "upcoming",
      ...base,
      startsInDays,
      startDate: trip.startDate,
      stop: firstStop,
    };
  }

  const visitedCount = trip.days
    .flatMap((d) => d.stops)
    .filter((s) => s.visited).length;

  if (dayIndex >= totalDays) {
    if (dayIndex - totalDays >= COMPLETED_GRACE_DAYS) return null;
    return { kind: "completed", ...base, visitedCount };
  }

  const today = trip.days[dayIndex].stops;
  const remainingToday = today.filter((s) => !s.visited);

  if (trip.currentStopId) {
    const here = today.find((s) => s.id === trip.currentStopId);
    if (here) {
      const upNext = remainingToday.find((s) => s.id !== here.id);
      return { kind: "atStop", ...base, dayIndex, stop: here, upNext };
    }
  }

  if (remainingToday.length > 0) {
    return {
      kind: "next",
      ...base,
      dayIndex,
      stop: remainingToday[0],
      isTomorrow: false,
    };
  }

  // Nothing left today: point to tomorrow's first stop, or wrap up the trip.
  const tomorrowFirst: TripStop | undefined = trip.days[dayIndex + 1]?.stops[0];
  if (tomorrowFirst) {
    return {
      kind: "next",
      ...base,
      dayIndex,
      stop: tomorrowFirst,
      isTomorrow: true,
    };
  }

  return { kind: "completed", ...base, visitedCount };
}

/** "16:30" -> "4:30 PM" */
export function formatStopTime(time?: string) {
  if (!time) return undefined;
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "2026-12-12" -> "Sat, Dec 12" */
export function formatTripDate(ymd: string) {
  return parseLocalDate(ymd).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
