import { DestinationCard } from "@/components/ui/DestinationCard";
import { Tabs } from "@/components/ui/Tabs";
import { colors, radius, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import { destinationsData } from "@/data/mock/destinations";
import { CircleChevronRight } from "lucide-react-native";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Discover() {
  const [category, setCategory] = useState("all");

  const renderCard = ({ item }: any) => (
    <DestinationCard
      image={item.image}
      title={item.title}
      location={item.location}
      rating={item.rating}
      width={170}
    />
  );

  const renderSeeMore = () => (
    <TouchableOpacity style={styles.seeMoreCard}>
      <CircleChevronRight color={colors.brand.primary} />
      <Text style={[typography.label, styles.seeMoreText]}>See all</Text>
    </TouchableOpacity>
  );

  return (
    <>
      <View style={[styles.container]}>
        <Tabs
          accessibilityLabel="Discover Places"
          value={category}
          onChange={setCategory}
          items={[
            { value: "all", label: "All" },
            {
              value: "nearby",
              label: "Nearby",
            },
            { value: "popular", label: "Popular" },
            { value: "for_you", label: "For You" },
            { value: "trending", label: "Trending" },
          ]}
        />
      </View>
      <FlatList
        contentContainerStyle={styles.imageRows}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        data={destinationsData}
        keyExtractor={(item) => item.title}
        renderItem={renderCard}
        ListFooterComponent={renderSeeMore}
        // Optional: ensures the footer aligns well in horizontal lists
        ListFooterComponentStyle={{ justifyContent: "center" }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  imageRows: {
    paddingHorizontal: space[5],
    gap: space[5],
  },
  container: {
    paddingBlock: space[2],
  },
  seeMoreCard: {
    width: 170,
    height: 240,
    // backgroundColor: colors.surface.,
    borderWidth: 3,
    borderStyle: "dashed",
    borderColor: colors.brand.primary,
    borderRadius: radius.card,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    // flexDirection: "row",
    gap: space[1],
  },
  seeMoreText: {
    color: colors.brand.primary,
  },
});
