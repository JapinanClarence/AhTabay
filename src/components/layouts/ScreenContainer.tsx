import { space } from "@/constants/theme";
import React from "react";
import {
  ScrollView,
  ScrollViewProps,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  padded?: boolean;
  backgroundColor?: string;
  contentContainerStyle?: ViewStyle;
  style?: ViewStyle;
  scrollViewProps?: ScrollViewProps;
}

export default function ScreenContainer({
  children,
  scrollable = false,
  padded = true,
  backgroundColor = "#F4F0E7",
  contentContainerStyle,
  style,
  scrollViewProps,
}: ScreenContainerProps) {
  return (
    <SafeAreaView style={[styles.container, { backgroundColor }, style]}>
      {scrollable ? (
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[
            padded && styles.content,
            contentContainerStyle,
          ]}
          showsVerticalScrollIndicator={false}
          {...scrollViewProps}
        >
          {children}
        </ScrollView>
      ) : (
        <View
          style={[styles.flex, padded && styles.content, contentContainerStyle]}
        >
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: space[5],
  },
});
