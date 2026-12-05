import { colors, fonts, radius, space } from "@/constants/theme";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import {
  Compass,
  House,
  Luggage,
  Map as MapIcon,
  UserRound,
  type LucideIcon,
} from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Keyed by route file name inside app/(tabs).
const icons: Record<string, LucideIcon> = {
  index: House,
  explore: Compass,
  map: MapIcon,
  trips: Luggage,
  profile: UserRound,
};

const BAR_HEIGHT = 68;
const hasLiquidGlass = isLiquidGlassAvailable();

/** Space a screen must leave at the bottom so content can scroll clear of the bar. */
export function useTabBarSpace() {
  const insets = useSafeAreaInsets();
  return BAR_HEIGHT + Math.max(insets.bottom, space[3]) + space[4];
}

export function BottomTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  return (
    <View
      style={[styles.wrapper, { bottom: Math.max(insets.bottom, space[3]) }]}
    >
      <View style={[styles.bar, !hasLiquidGlass && styles.barFallback]}>
        {hasLiquidGlass && (
          <GlassView
            style={[StyleSheet.absoluteFill, styles.glass]}
            colorScheme="light"
            // Keeps labels readable when photos or maps scroll underneath.
            tintColor="rgba(255, 255, 255, 0.7)"
          />
        )}

        <View style={styles.row} accessibilityRole="tablist">
          {state.routes.map((route, index) => {
            const Icon = icons[route.name];
            if (!Icon) return null;

            const { options } = descriptors[route.key];
            const label = options.title ?? route.name;
            const focused = state.index === index;
            const color = focused ? colors.brand.primary : colors.text.secondary;

            const onPress = () => {
              const event = emitter.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) {
                navigateToTab(route.key);
              }
            };

            const onLongPress = () => {
              emitter.emit({ type: "tabLongPress", target: route.key });
            };

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                onLongPress={onLongPress}
                accessibilityRole="tab"
                accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
                accessibilityState={{ selected: focused }}
                style={({ pressed }) => [
                  styles.item,
                  focused && styles.itemFocused,
                  pressed && styles.itemPressed,
                ]}
              >
                <Icon size={22} color={color} strokeWidth={focused ? 2.4 : 1.8} />
                <Text
                  numberOfLines={1}
                  // Five tabs share one row, so cap scaling to avoid truncation.
                  maxFontSizeMultiplier={1.3}
                  style={[styles.label, focused && styles.labelFocused, { color }]}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: space[3],
    right: space[3],
    alignItems: "center",
    pointerEvents: "box-none",
  },
  bar: {
    width: "100%",
    maxWidth: 480,
    minHeight: BAR_HEIGHT,
    borderRadius: radius.pill,
    boxShadow: "0px 6px 20px rgba(24, 62, 67, 0.14)",
  },
  barFallback: {
    // surface.card at 96% for a soft frosted look without a blur library.
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  glass: {
    borderRadius: radius.pill,
  },
  row: {
    flex: 1,
    flexDirection: "row",
    alignItems: "stretch",
    padding: space[1] + 2,
  },
  item: {
    flex: 1,
    minHeight: space[12],
    alignItems: "center",
    justifyContent: "center",
    gap: space[1],
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: "transparent",
  },
  itemFocused: {
    backgroundColor: colors.surface.secondary,
    borderColor: colors.surface.card,
  },
  itemPressed: {
    opacity: 0.6,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 11,
  },
  labelFocused: {
    fontFamily: fonts.semiBold,
  },
});
