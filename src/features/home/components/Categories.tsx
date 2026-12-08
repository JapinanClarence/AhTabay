import { Button } from "@/components/ui/Button";
import CategoriesCard from "@/components/ui/CategoriesCard";
import { colors, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import { categoriesData } from "@/data/mock/categories";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Categories() {
  return (
    <View>
      <View
        style={[
          styles.container,
          {
            flex: 1,
            alignItems: "center",
            flexDirection: "row",
            justifyContent: "space-between",
          },
        ]}
      >
        <Text
          style={[typography.sectionHeading, { color: colors.text.primary }]}
        >
          Categories
        </Text>
        <View>
          <Button title="See all" variant="link" />
        </View>
      </View>
      <FlatList
        contentContainerStyle={styles.categoriesRow}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        data={categoriesData}
        keyExtractor={(item) => item.label}
        renderItem={({ item }) => (
          <CategoriesCard image={item.image} label={item.label} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: space[5],
    paddingBlock: space[2],
  },
  categoriesRow: {
    paddingHorizontal: space[5],
    gap: space[3],
  },
});
