import { Button } from "@/components/ui/Button";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { colors, radius, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import { ScrollView, StyleSheet, Text, View } from "react-native";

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
        <DestinationCard
          image={require("@/assets/images/siargo sugba lagoon.jpeg")}
          title="Sugba Lagoon"
          location="Siargo"
          blurIntensity={10}
          rating={5}
        />
        <DestinationCard
          image={require("@/assets/images/sleeping-dino.jpeg")}
          title="Sleeping Dino"
          location="Mati City"
          blurIntensity={10}
          rating={3}
        />
        <DestinationCard
          image={require("@/assets/images/pujada.jpeg")}
          title="Pujada"
          location="Mati City"
          blurIntensity={10}
          rating={4.5}
        />
        <DestinationCard
          image={require("@/assets/images/davao-coastal.jpeg")}
          title="Davao Coastal"
          location="Davao City"
          blurIntensity={10}
          rating={4}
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
