import { type ImageSource } from "expo-image";

export type TravelMode = "drive" | "walk";

export type TripStop = {
  id: string;
  name: string;
  /** Optional. A map-pin placeholder is shown when omitted. */
  image?: ImageSource;
  /** Planned local time, 24h "HH:mm". */
  time?: string;
  visited?: boolean;
  /**
   * Live route info from the location service. Leave undefined when location
   * is off or unavailable; the card then hides distance instead of guessing.
   */
  distanceKm?: number;
  travelMinutes?: number;
  travelMode?: TravelMode;
};

export type TripDay = {
  stops: TripStop[];
};

export type Trip = {
  id: string;
  name: string;
  /** Local start date, "YYYY-MM-DD". Day 1 of `days`. */
  startDate: string;
  days: TripDay[];
  /** Set when the user is geofenced at a stop. */
  currentStopId?: string;
};

/** What the home trip card shows. Derived from a Trip with getTripCardModel(). */
export type TripCardModel =
  | {
      kind: "upcoming";
      tripName: string;
      totalDays: number;
      startsInDays: number;
      startDate: string;
      stop: TripStop;
    }
  | {
      kind: "next";
      tripName: string;
      totalDays: number;
      /** 0-based. */
      dayIndex: number;
      stop: TripStop;
      /** True when the next stop is the first one of tomorrow. */
      isTomorrow: boolean;
    }
  | {
      kind: "atStop";
      tripName: string;
      totalDays: number;
      dayIndex: number;
      stop: TripStop;
      upNext?: TripStop;
    }
  | {
      kind: "completed";
      tripName: string;
      totalDays: number;
      visitedCount: number;
    };
