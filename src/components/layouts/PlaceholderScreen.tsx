import { useTabBarSpace } from "@/components/layouts/BottomTabBar";
import { colors, fonts, space } from "@/constants/theme";
import { ScrollView, StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  title: string;
  description: string;
};

/** Temporary body for tabs that have not been designed yet. */
export function PlaceholderScreen({ title, description }: Props) {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useTabBarSpace();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + space[6], paddingBottom: tabBarSpace },
      ]}
    >
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface.canvas,
  },
  content: {
    paddingHorizontal: space[5],
    gap: space[2],
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.text.primary,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.text.secondary,
  },
});
