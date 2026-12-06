import { SearchField } from "@/components/ui/SearchField";
import { colors, fonts, space } from "@/constants/theme";
import { MapPin } from "lucide-react-native";
import { useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import {
  useSafeAreaInsets,
  type EdgeInsets,
} from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const styles = createStyles(insets);

  const [query, setQuery] = useState("");

  return (
    <View style={styles.screen}>
      <View style={styles.hero}>
        <Image
          source={require("@/assets/images/davao-coastal.jpeg")}
          resizeMode="cover"
          style={styles.bgImage}
        />
        <View style={styles.container}>
          <View style={styles.heading}>
            {/* Icons take colors as props, not styles */}
            <MapPin size={20} color={colors.text.inverse} />
            <Text style={styles.headingText}>Lupon, Davao Oriental</Text>
          </View>
          <Text style={styles.subheading}>Plan your next adventures!</Text>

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
    screen: {
      flex: 1,
      backgroundColor: colors.surface.canvas,
    },
    container: {
      paddingHorizontal: space[5],
    },
    hero: {
      height: 300,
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
      marginBottom: space[5],
    },
    headingText: {
      flexShrink: 1, // lets long place names wrap
      fontFamily: fonts.bold, // sets the weight
      fontSize: 20,
      color: colors.text.inverse,
    },
    subheading: {
      fontFamily: fonts.medium,
      fontSize: 15,
      color: colors.text.inverse,
    },
  });
