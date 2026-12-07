import { Button } from "@/components/ui/Button";
import { colors, space } from "@/constants/theme";
import { typography } from "@/constants/typography";
import { StyleSheet, Text, View } from "react-native";

export default function Categories() {
  return (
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
      <Text style={[typography.sectionHeading, { color: colors.text.primary }]}>
        Categories
      </Text>
      <View>
        <Button title="See all" variant="link" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: space[5],
    paddingBlock: space[2],
  },
});
