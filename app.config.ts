import type { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Ah Tabay",
  slug: "ah-tabay",
  version: "1.0.0",
  orientation: "portrait",
  scheme: "ahtabay",
  userInterfaceStyle: "automatic",
  platforms: ["ios", "android"],
  icon: "./assets/images/icon.png",
  ios: {
    bundleIdentifier: "com.JapinanClarence.ahtabay",
    icon: "./assets/expo.icon",
  },
  android: {
    package: "com.JapinanClarence.ahtabay",
    adaptiveIcon: {
      backgroundColor: "#E6F4FE",
      foregroundImage: "./assets/images/android-icon-foreground.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
  },
  plugins: [
    "expo-router",
    [
      "expo-splash-screen",
      {
        backgroundColor: "#208AEF",
        image: "./assets/images/splash-icon.png",
        imageWidth: 76,
      },
    ],
    "expo-sqlite",
    "@rnmapbox/maps",
    [
      "expo-location",
      { locationWhenInUsePermission: "Show your location on the map." },
    ],
  ],
  experiments: { typedRoutes: true, reactCompiler: true },
});
