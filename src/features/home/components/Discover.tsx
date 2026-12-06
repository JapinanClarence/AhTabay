import { Button } from "@/components/ui/Button";
import { colors, radius, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Discover() {
  return (
    <>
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
          source={require("@/assets/images/siargo sugba lagoon.jpeg")}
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
    </>
  );
}

const styles = StyleSheet.create({
  cardImage: {
    width: 200,
    height: 200,
    borderRadius: radius.card,
  },
  imageRows: {
    paddingHorizontal: space[5],
    gap: space[5],
  },
  container: {
    paddingHorizontal: space[5],
    paddingTop: space[5],
  },
});
