import { colors } from "@/constants/theme";
import Categories from "@/features/home/components/Categories";
import CurrentTrip from "@/features/home/components/CurrentTrip";
import Discover from "@/features/home/components/Discover";
import Hero from "@/features/home/components/Hero";
import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState("");

  return (
    <ScrollView style={styles.screen}>
      <Hero />
      <CurrentTrip />
      <Categories />
      <Discover />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface.canvas,
  },
});
