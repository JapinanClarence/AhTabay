import { useTabBarSpace } from "@/components/layouts/BottomTabBar";
import { colors, fonts } from "@/constants/theme";
import { StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  value: string;
};

/** Temporary body for tabs that have not been designed yet. */
export function Header({ value }: Props) {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useTabBarSpace();

  return (
    <Text accessibilityRole="header" style={styles.text}>
      {value}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.text.primary,
  },
});
