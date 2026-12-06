import { colors, radius, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import type { LucideIcon } from "lucide-react-native";
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

export type ButtonVariant = "primary" | "secondary" | "link";
export type ButtonSize = "md" | "sm";

export type ButtonProps = {
  /** Visible label. Use sentence case. */
  title: string;
  onPress?: () => void;
  /** primary: main action. secondary: supporting action. link: low-emphasis text action. */
  variant?: ButtonVariant;
  /** md: 48px min height (default). sm: 44px min height (minimum touch target). */
  size?: ButtonSize;
  /** Shows a spinner and blocks presses. */
  loading?: boolean;
  disabled?: boolean;
  /** Stretch to the parent's width. Ignored for the link variant. */
  fullWidth?: boolean;
  /** Lucide icon component shown before the label, e.g. leftIcon={Plus}. */
  leftIcon?: LucideIcon;
  /** Lucide icon component shown after the label. */
  rightIcon?: LucideIcon;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const LABEL_COLOR: Record<ButtonVariant, string> = {
  primary: colors.text.inverse,
  secondary: colors.text.primary,
  link: colors.brand.primary,
};

const VARIANT_STYLE: Record<ButtonVariant, ViewStyle> = {
  primary: { backgroundColor: colors.brand.primary },
  secondary: {
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  link: {
    backgroundColor: "transparent",
    alignSelf: "flex-start",
    paddingHorizontal: space[1],
  },
};

const PRESSED_STYLE: Record<ButtonVariant, ViewStyle> = {
  primary: { opacity: 0.85 },
  secondary: { backgroundColor: colors.surface.secondary },
  link: { opacity: 0.6 },
};

/** Reusable button with primary, secondary and link variants. */
export function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  accessibilityLabel,
  accessibilityHint,
  testID,
  style,
}: ButtonProps) {
  const isInactive = disabled || loading;
  const isLink = variant === "link";
  const labelColor = LABEL_COLOR[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={isInactive}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isInactive, busy: loading }}
      hitSlop={isLink ? { top: 8, bottom: 8, left: 8, right: 8 } : undefined}
      style={({ pressed }) => [
        {
          alignItems: "center",
          justifyContent: "center",
          borderRadius: radius.button,
          paddingHorizontal: space[5],
          // minHeight (not height) so labels can grow with system font scaling.
          minHeight: size === "sm" ? 44 : 48,
          paddingVertical: size === "sm" ? space[2] : space[3],
        },
        VARIANT_STYLE[variant],
        pressed && !isInactive && PRESSED_STYLE[variant],
        fullWidth && !isLink && { alignSelf: "stretch" },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: space[2],
        }}
      >
        {loading ? (
          <ActivityIndicator size="small" color={labelColor} />
        ) : (
          LeftIcon && (
            <LeftIcon size={18} strokeWidth={1.8} color={labelColor} />
          )
        )}
        <Text
          style={[
            typography.label,
            { color: labelColor, textAlign: "center" },
            // Underline keeps links distinguishable without relying on color alone.
            isLink && { textDecorationLine: "underline" },
          ]}
        >
          {title}
        </Text>
        {!loading && RightIcon && (
          <RightIcon size={18} strokeWidth={1.8} color={labelColor} />
        )}
      </View>
    </Pressable>
  );
}
