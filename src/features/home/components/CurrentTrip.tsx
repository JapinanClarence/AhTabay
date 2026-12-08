import { CurrentTripCard } from "@/components/ui/CurrentTripCard";
import { space } from "@/constants/theme";
import { MOCK_NOW, currentTripData } from "@/data/mock/trips";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { getTripCardModel } from "../utils/tripCard";

/**
 * Home section for the active or upcoming trip. Renders nothing when there
 * isn't one. Swap the mock data and MOCK_NOW for the trips store and
 * `new Date()` once trips are wired up.
 */
export default function CurrentTrip() {
  const router = useRouter();
  const model = useMemo(
    () => getTripCardModel(currentTripData, MOCK_NOW),
    [],
  );

  if (!model) return null;

  return (
    <View style={styles.container}>
      <CurrentTripCard
        model={model}
        onOpenTrip={() => router.navigate("/trips")}
        onViewItinerary={() => router.navigate("/trips")}
        onViewRecap={() => router.navigate("/trips")}
        onDirections={() => router.navigate("/map")}
        // TODO: mark the stop visited in the trips store, then let the model re-derive.
        onMarkVisited={() => {}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: space[5],
    paddingTop: space[5],
    paddingBottom: space[2],
  },
});
