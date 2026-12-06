// Typography tokens from Claude.md (section 4). Components should read from here.
// Colors are intentionally not included: apply `colors.text.*` from ./theme.
import type { TextStyle } from "react-native";

import { fonts } from "./theme";

export const fontSizes = {
  display: 32,
  screenHeading: 28,
  sectionHeading: 20,
  cardHeading: 16,
  bodyLarge: 16,
  body: 14,
  label: 14,
  supporting: 12,
} as const;

export const lineHeights = {
  display: 40,
  screenHeading: 36,
  sectionHeading: 28,
  cardHeading: 22,
  bodyLarge: 24,
  body: 20,
  label: 20,
  supporting: 16,
} as const;

export type FontSizeToken = keyof typeof fontSizes;

export type TypographyVariant =
  | "display"
  | "screenHeading"
  | "sectionHeading"
  | "cardHeading"
  | "bodyLarge"
  | "body"
  | "label"
  | "supporting"
  | "supportingMedium";

type TypographyStyle = Pick<
  TextStyle,
  "fontFamily" | "fontSize" | "lineHeight"
>;

// Use for distances, times, prices, and statistics: style={[typography.body, tabularNumbers]}
export const tabularNumbers: Pick<TextStyle, "fontVariant"> = {
  fontVariant: ["tabular-nums"],
};

// Do not set allowFontScaling={false} on Text so system font scaling is respected.
export const typography: Record<TypographyVariant, TypographyStyle> = {
  display: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.display,
    lineHeight: lineHeights.display,
  },
  screenHeading: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.screenHeading,
    lineHeight: lineHeights.screenHeading,
  },
  sectionHeading: {
    fontFamily: fonts.semiBold,
    fontSize: fontSizes.sectionHeading,
    lineHeight: lineHeights.sectionHeading,
  },
  cardHeading: {
    fontFamily: fonts.semiBold,
    fontSize: fontSizes.cardHeading,
    lineHeight: lineHeights.cardHeading,
  },
  bodyLarge: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.bodyLarge,
    lineHeight: lineHeights.bodyLarge,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.label,
  },
  supporting: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.supporting,
    lineHeight: lineHeights.supporting,
  },
  supportingMedium: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.supporting,
    lineHeight: lineHeights.supporting,
  },
};
