import { colors, fonts, radius } from "@/constants/theme";
import { Image, type ImageSource } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

interface CategoriesCardProps {
  image: ImageSource;
  label: string;
  link?: string | null;
}

export default function CategoriesCard({
  image,
  label,
  link,
}: CategoriesCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image style={styles.image} contentFit="cover" source={image} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    // height: 70,
    maxWidth: 80,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    height: 70,
    width: 70,
    borderRadius: radius.pill,
    backgroundColor: colors.surface.card,
  },
  image: {
    height: "100%",
    width: "100%",
    borderRadius: radius.pill,
  },
  label: {
    fontFamily: fonts.semiBold,
    color: colors.text.primary,
  },
});
