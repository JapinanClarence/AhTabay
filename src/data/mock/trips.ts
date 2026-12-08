import { Trip } from "@/types/trips";

/**
 * Fixed "now" for the mock so the home card shows a predictable state.
 * Try other values to preview each state of the card:
 * - "2026-12-08T10:00:00" -> upcoming (starts in 4 days)
 * - "2026-12-12T14:10:00" -> next stop (Sleeping Dino)
 * - "2026-12-14T19:00:00" -> completed
 * Set `currentStopId` on the trip to preview the "You're here" state.
 */
export const MOCK_NOW = new Date("2026-12-12T14:10:00");

export const currentTripData: Trip | null = {
  id: "trip-mati-01",
  name: "Mati Coastal Escape",
  startDate: "2026-12-12",
  // currentStopId: "s2",
  days: [
    {
      stops: [
        {
          id: "s1",
          name: "Pujada Bay",
          time: "09:00",
          visited: true,
          image: require("@/assets/images/pujada.jpeg"),
        },
        {
          id: "s2",
          name: "Sleeping Dino Viewpoint",
          time: "16:30",
          image: require("@/assets/images/sleeping-dino.jpeg"),
          distanceKm: 2.4,
          travelMinutes: 8,
          travelMode: "drive",
        },
      ],
    },
    {
      stops: [
        { id: "s3", name: "Dahican Beach", time: "07:00" },
        { id: "s4", name: "Mati City Baywalk", time: "17:00" },
      ],
    },
    {
      stops: [
        {
          id: "s5",
          name: "Davao Coastal Road",
          time: "09:30",
          image: require("@/assets/images/davao-coastal.jpeg"),
        },
      ],
    },
  ],
};
