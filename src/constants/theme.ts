// Design tokens from Claude.md. Components should read from here.

export const colors = {
  brand: {
    primary: "#176D70",
    accent: "#F4A64A",
  },
  surface: {
    canvas: "#F4F0E7",
    card: "#FFFFFF",
    secondary: "#DDEAE4",
  },
  text: {
    primary: "#183E43",
    secondary: "#64736F",
    inverse: "#FFFFFF",
  },
  border: {
    subtle: "#E3E7E2",
  },
  state: {
    success: "#287A58",
    warning: "#A96818",
    error: "#B54747",
    info: "#326C9A",
  },
} as const;

export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

export const radius = {
  chip: 8,
  input: 12,
  button: 14,
  card: 16,
  feature: 20,
  pill: 999,
} as const;

// Names must match the keys loaded with useFonts in app/_layout.tsx.
export const fonts = {
  regular: "PlusJakartaSans_400Regular",
  medium: "PlusJakartaSans_500Medium",
  semiBold: "PlusJakartaSans_600SemiBold",
  bold: "PlusJakartaSans_700Bold",
} as const;
