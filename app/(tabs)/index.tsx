import { Button } from "@/components/ui/Button";
import { SearchField } from "@/components/ui/SearchField";
import { colors, radius, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import { MapPin } from "lucide-react-native";
import { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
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
            Easily discover, plan, and expolore top destinations.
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
      <View
        style={[
          styles.container,
          {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          },
        ]}
      >
        <Text
          style={[
            typography.cardHeading,
            { color: colors.text.primary, marginBottom: space[2] },
          ]}
        >
          Discover places
        </Text>
        <Button title="See all" variant="link" />
      </View>
      <ScrollView
        horizontal={true}
        contentContainerStyle={styles.imageRows}
        showsHorizontalScrollIndicator={false}
      >
        <Image
          source={require("@/assets/images/davao-coastal.jpeg")}
          resizeMode="cover"
          style={styles.cardImage}
        />
        <Image
          source={require("@/assets/images/sleeping-dino.jpeg")}
          resizeMode="cover"
          style={styles.cardImage}
        />
        <Image
          source={require("@/assets/images/pujada.jpeg")}
          resizeMode="cover"
          style={styles.cardImage}
        />
        <Image
          source={require("@/assets/images/davao-coastal.jpeg")}
          resizeMode="cover"
          style={styles.cardImage}
        />
      </ScrollView>
    </View>
  );
}

const createStyles = (insets: EdgeInsets) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.surface.canvas,
    },
    hero: {
      gap: space[5],
      paddingHorizontal: space[5],
      paddingBottom: space[5],
    },
    container: {
      paddingHorizontal: space[5],
      paddingTop: space[5],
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
    cardImage: {
      width: 200,
      height: 200,
      borderRadius: radius.card,
    },
    imageRows: {
      paddingHorizontal: space[5],
      gap: space[5],
    },
  });
