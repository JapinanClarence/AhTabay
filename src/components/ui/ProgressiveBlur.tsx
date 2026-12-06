import MaskedViewNative from "@react-native-masked-view/masked-view";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import type { ComponentProps, ComponentType, ReactElement } from "react";
import {
  StyleSheet,
  View,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from "react-native";

// The package types predate React 19 and are rejected as a JSX element, so
// the documented props are re-declared here.
const MaskedView = MaskedViewNative as unknown as ComponentType<
  ViewProps & {
    maskElement: ReactElement;
    androidRenderingMode?: "software" | "hardware";
  }
>;

type BlurTarget = ComponentProps<typeof BlurView>["blurTarget"];

export type ProgressiveBlurProps = {
  /** Android only: ref to the BlurTargetView that wraps the content to blur. */
  blurTarget?: BlurTarget;
  /** Blur strength (1-100) reached at the bottom edge. Default 40. */
  intensity?: number;
  /** Optional Deep Forest tint (0-1) that fades in with the blur. Default 0.12. */
  tintOpacity?: number;
  style?: StyleProp<ViewStyle>;
};

// Eased alpha ramp (smoothstep-like). Many stops keep the fade free of a
// visible start line; a plain 0 -> 1 gradient shows a faint edge.
const MASK_COLORS = [
  "rgba(0,0,0,0)",
  "rgba(0,0,0,0.02)",
  "rgba(0,0,0,0.10)",
  "rgba(0,0,0,0.26)",
  "rgba(0,0,0,0.50)",
  "rgba(0,0,0,0.74)",
  "rgba(0,0,0,0.90)",
  "rgba(0,0,0,0.98)",
  "rgba(0,0,0,1)",
] as const;
const MASK_LOCATIONS = [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87, 1] as const;

/**
 * One blur whose strength fades from none at the top edge to full at the
 * bottom, by masking a BlurView with a gradient. Size it with `style`
 * (usually absolutely positioned). Decorative: ignores touches and screen readers.
 */
export function ProgressiveBlur({
  blurTarget,
  intensity = 40,
  tintOpacity = 0.12,
  style,
}: ProgressiveBlurProps) {
  return (
    <MaskedView
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      androidRenderingMode="hardware"
      style={style}
      maskElement={
        <LinearGradient
          colors={MASK_COLORS}
          locations={MASK_LOCATIONS}
          style={StyleSheet.absoluteFill}
        />
      }
    >
      <BlurView
        blurTarget={blurTarget}
        blurMethod="dimezisBlurViewSdk31Plus"
        intensity={intensity}
        style={StyleSheet.absoluteFill}
      />
      {tintOpacity > 0 && (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: `rgba(24, 62, 67, ${tintOpacity})` },
          ]}
        />
      )}
    </MaskedView>
  );
}
