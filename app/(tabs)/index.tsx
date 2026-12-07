import { colors } from "@/constants/theme";
import Categories from "@/features/home/components/Categories";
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
      <Discover />
      <Categories />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface.canvas,
  },
});
