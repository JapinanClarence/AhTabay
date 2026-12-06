import { colors, fonts, radius, space } from "@/constants/theme";
import { tabularNumbers, typography } from "@/constants/typography";
import { BlurTargetView, BlurView } from "expo-blur";
import { Image, type ImageSource } from "expo-image";
import { MapPin, Star } from "lucide-react-native";
import { useRef, type ComponentRef } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type DimensionValue,
  type StyleProp,
  type ViewStyle,
} from "react-native";

export type DestinationCardProps = {
  /** Local `require(...)` asset or `{ uri }`. */
  image: ImageSource;
  /** Destination name. Wraps up to two lines. */
  title: string;
  /** Location line, e.g. "Siargao, Surigao del Norte". */
  location?: string;
  /** Only pass a real rating. Nothing is rendered when omitted. */
  rating?: number;
  /** Card width. Number (dp) or percentage string. Default 200. */
  width?: DimensionValue;
  /** Card height. Number (dp) or percentage string. Default 240. */
  height?: DimensionValue;
  /** Optional ratio (width / height). Use it with `width` only and leave `height` unset. */
  aspectRatio?: number;
  /** Corner radius. Use `radius.card` (default) or `radius.feature` for large cards. */
  borderRadius?: number;
  /** Blur strength behind the text panel, 1-100. Default 40. */
  blurIntensity?: number;
  /** Tap handler. Omit for a non-interactive card. */
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const PANEL_INSET = space[2];

/**
 * Photo-led destination card with a frosted-glass text panel.
 *
 * The title and location sit on a blurred, lightly tinted panel instead of a
 * dark gradient, so the photo stays bright while the text remains readable.
 * Size is fully controlled by `width`, `height` (or `aspectRatio`).
 *
 * @example
 * <DestinationCard
 *   image={require("@/assets/images/pujada.jpeg")}
 *   title="Pujada Bay"
 *   location="Mati, Davao Oriental"
 *   width={220}
 *   height={280}
 *   onPress={() => router.push("/destinations/1")}
 * />
 */
export function DestinationCard({
  image,
  title,
  location,
  rating,
  width = 200,
  height = 240,
  aspectRatio,
  borderRadius = radius.card,
  blurIntensity = 40,
  onPress,
  accessibilityLabel,
  accessibilityHint,
  testID,
  style,
}: DestinationCardProps) {
  // Android only blurs what is inside a BlurTargetView; iOS ignores the target.
  const blurTarget = useRef<ComponentRef<typeof BlurTargetView>>(null);

  const label =
    accessibilityLabel ??
    [
      title,
      location,
      rating != null ? `Rated ${rating.toFixed(1)} out of 5` : undefined,
    ]
      .filter(Boolean)
      .join(", ");

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      testID={testID}
      accessibilityRole={onPress ? "button" : "image"}
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => [
        styles.card,
        {
          width,
          height: aspectRatio ? undefined : height,
          aspectRatio,
          borderRadius,
        },
        pressed && styles.pressed,
        style,
      ]}
    >
      <BlurTargetView ref={blurTarget} style={StyleSheet.absoluteFill}>
        <Image
          source={image}
          contentFit="cover"
          transition={150}
          // Decorative: the card's accessibilityLabel already names the place.
          accessible={false}
          style={StyleSheet.absoluteFill}
        />
      </BlurTargetView>

      <View style={[styles.panel]}>
        <BlurView
          blurTarget={blurTarget}
          blurMethod="dimezisBlurViewSdk31Plus"
          // tint="dark"
          intensity={blurIntensity}
          style={StyleSheet.absoluteFill}
        />
        {/* Light brand tint keeps contrast on bright photos, no gradient. */}
        <View style={[StyleSheet.absoluteFill, styles.tint]} />

        <View style={styles.content}>
          <Text
            numberOfLines={2}
            style={[typography.cardHeading, styles.title]}
          >
            {title}
          </Text>

          {(location || rating != null) && (
            <View style={styles.metaRow}>
              {location ? (
                <View style={styles.location}>
                  <MapPin
                    size={14}
                    strokeWidth={1.8}
                    color={colors.text.inverse}
                  />
                  <Text
                    numberOfLines={1}
                    style={[typography.supporting, styles.meta]}
                  >
                    {location}
                  </Text>
                </View>
              ) : (
                <View style={{ flex: 1 }} />
              )}

              {rating != null && (
                <View style={styles.rating}>
                  <Star
                    size={14}
                    strokeWidth={1.8}
                    color={colors.brand.accent}
                    fill={colors.brand.accent}
                  />
                  <Text
                    style={[
                      typography.supportingMedium,
                      tabularNumbers,
                      styles.meta,
                    ]}
                  >
                    {rating.toFixed(1)}
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    justifyContent: "flex-end",
    backgroundColor: colors.surface.secondary,
    // Android needs an explicit clip for the blur layer to respect the radius.
    ...Platform.select({ android: { elevation: 0 } }),
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  panel: {
    // margin: PANEL_INSET,
    overflow: "hidden",
    // borderWidth: StyleSheet.hairlineWidth * 2,
    // borderColor: "rgba(255, 255, 255, 0.35)",
  },
  tint: {
    // Deep Forest at low opacity: brand-aligned and avoids a gray wash.
    backgroundColor: "rgba(24, 62, 67, 0.28)",
  },
  content: {
    paddingHorizontal: space[3],
    paddingVertical: space[3],
    gap: space[1],
  },
  title: {
    color: colors.text.inverse,
    fontFamily: fonts.semiBold,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space[2],
  },
  location: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: space[1],
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[1],
  },
  meta: {
    color: colors.text.inverse,
  },
});
