import { colors, radius, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import type { LucideIcon } from "lucide-react-native";
import { useCallback, useRef } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  type LayoutChangeEvent,
  type ScrollViewInstance,
  type StyleProp,
  type ViewStyle,
} from "react-native";

export type TabItem<T extends string = string> = {
  /** Unique, stable value. Passed to `onChange` when the tab is pressed. */
  value: T;
  /** Visible label. Use sentence case, e.g. "Recommendations". */
  label: string;
  /** Optional Lucide icon component shown before the label. */
  icon?: LucideIcon;
  disabled?: boolean;
  accessibilityLabel?: string;
  testID?: string;
};

export type TabsProps<T extends string = string> = {
  /** Tabs to render, in order. */
  items: ReadonlyArray<TabItem<T>>;
  /** Currently selected tab value (controlled). */
  value: T;
  onChange: (value: T) => void;
  /** Horizontal padding of the scrolling row. Default `space[5]` (20) to match screen padding. */
  contentPadding?: number;
  /** Accessibility label for the whole tab list, e.g. "Destination categories". */
  accessibilityLabel?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

/**
 * Horizontally scrolling pill tabs for filters and categories.
 *
 * The selected tab uses Coastal Teal with inverse text; the others sit on a white
 * surface with a subtle border. The selected tab is scrolled into view when it
 * changes, so tabs that start off-screen stay visible.
 *
 * @example
 * const [category, setCategory] = useState("all");
 *
 * <Tabs
 *   accessibilityLabel="Destination categories"
 *   value={category}
 *   onChange={setCategory}
 *   items={[
 *     { value: "all", label: "All" },
 *     { value: "popular", label: "Popular" },
 *     { value: "recommendations", label: "Recommendations" },
 *   ]}
 * />
 */
export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  contentPadding = space[5],
  accessibilityLabel,
  testID,
  style,
  contentContainerStyle,
}: TabsProps<T>) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const viewportWidth = useRef(0);
  const layouts = useRef<Record<string, { x: number; width: number }>>({});

  const scrollToTab = useCallback(
    (tabValue: string) => {
      const layout = layouts.current[tabValue];
      if (!layout || viewportWidth.current === 0) return;
      // Center the tab when possible. ScrollView clamps out-of-range offsets.
      const x = layout.x - (viewportWidth.current - layout.width) / 2;
      scrollRef.current?.scrollTo({ x: Math.max(0, x), animated: true });
    },
    [],
  );

  const handleTabLayout = (tabValue: string, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    layouts.current[tabValue] = { x, width };
  };

  const handlePress = (tabValue: T) => {
    scrollToTab(tabValue);
    if (tabValue !== value) onChange(tabValue);
  };

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      onLayout={(event) => {
        viewportWidth.current = event.nativeEvent.layout.width;
        scrollToTab(value);
      }}
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      style={[{ flexGrow: 0 }, style]}
      contentContainerStyle={[
        {
          paddingHorizontal: contentPadding,
          paddingVertical: space[1],
          gap: space[2],
        },
        contentContainerStyle,
      ]}
    >
      {items.map((item) => {
        const selected = item.value === value;
        const Icon = item.icon;
        const textColor = selected ? colors.text.inverse : colors.text.primary;

        return (
          <Pressable
            key={item.value}
            onPress={() => handlePress(item.value)}
            onLayout={(event) => handleTabLayout(item.value, event)}
            disabled={item.disabled}
            testID={item.testID}
            accessibilityRole="tab"
            accessibilityLabel={item.accessibilityLabel ?? item.label}
            accessibilityState={{ selected, disabled: item.disabled }}
            style={({ pressed }) => [
              {
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: space[2],
                // minHeight (not height) so labels can grow with system font scaling.
                minHeight: 44,
                paddingHorizontal: space[5],
                paddingVertical: space[2],
                borderRadius: radius.pill,
                borderWidth: 1,
                backgroundColor: selected
                  ? colors.brand.primary
                  : colors.surface.card,
                borderColor: selected
                  ? colors.brand.primary
                  : colors.border.subtle,
              },
              pressed &&
                !selected && { backgroundColor: colors.surface.secondary },
              pressed && selected && { opacity: 0.85 },
              item.disabled && { opacity: 0.5 },
            ]}
          >
            {Icon && <Icon size={16} strokeWidth={1.8} color={textColor} />}
            <Text style={[typography.label, { color: textColor }]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
