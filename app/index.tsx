import { styles } from "@/styles/home.styles";
import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ah Tabay!</Text>
      <Text>Plan your next trip.</Text>
    </View>
  );
}
