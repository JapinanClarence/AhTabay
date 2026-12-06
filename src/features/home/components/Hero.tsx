import { SearchField } from "@/components/ui/SearchField";
import { colors, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import { MapPin } from "lucide-react-native";
import { useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import {
  useSafeAreaInsets,
  type EdgeInsets,
} from "react-native-safe-area-context";

export default function Hero() {
  const insets = useSafeAreaInsets();
  const styles = createStyles(insets);

  const [query, setQuery] = useState("");

  return (
    <View>
      <Image
        source={require("@/assets/images/davao-coastal.jpeg")}
        resizeMode="cover"
        style={styles.bgImage}
      />
      <View style={styles.hero}>
        <View style={styles.heading}>
          {/* Icons take colors as props, not styles */}
          <MapPin size={20} color={colors.text.inverse} />
          <Text style={[typography.label, { color: colors.text.inverse }]}>
            Lupon, Davao Oriental
          </Text>
        </View>
        <Text
          style={[typography.sectionHeading, { color: colors.text.inverse }]}
        >
          Easily discover, plan, and explore top destinations.
        </Text>
        <View>
          <SearchField
            placeholder="Where do you want to go?"
            value={query}
            onChangeText={setQuery}
          />
        </View>
      </View>
    </View>
  );
}

const createStyles = (insets: EdgeInsets) =>
  StyleSheet.create({
    hero: {
      gap: space[5],
      paddingHorizontal: space[5],
      paddingBottom: space[5],
    },
    bgImage: {
      ...StyleSheet.absoluteFill,
      width: "100%",
      height: "100%",
    },
    heading: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[2],
      paddingTop: insets.top + space[3], // dynamic value
    },
  });
