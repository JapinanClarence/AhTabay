import { colors } from "@/constants/theme";
import Discover from "@/features/home/components/Discover";
import Hero from "@/features/home/components/Hero";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState("");

  return (
    <View style={styles.screen}>
      <Hero />
      <Discover />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface.canvas,
  },
});
