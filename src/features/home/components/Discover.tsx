import { DestinationCard } from "@/components/ui/DestinationCard";
import { Tabs } from "@/components/ui/Tabs";
import { radius, space } from "@/constants/theme";
import { destinationsData } from "@/data/mock/destinations";
import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";

export default function Discover() {
  const [category, setCategory] = useState("all");

  return (
    <>
      <View style={[styles.container]}>
        <Tabs
          accessibilityLabel="Discover Places"
          value={category}
          onChange={setCategory}
          items={[
            { value: "all", label: "All" },
            { value: "popular", label: "Popular" },
            { value: "recommendations", label: "Recommendations" },
          ]}
        />
      </View>
      <FlatList
        contentContainerStyle={styles.imageRows}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        data={destinationsData}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <DestinationCard
            image={item.image}
            title={item.title}
            location={item.location}
            rating={item.rating}
          />
        )}
      />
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
    // paddingHorizontal: space[5],
    paddingBlock: space[2],
  },
});
