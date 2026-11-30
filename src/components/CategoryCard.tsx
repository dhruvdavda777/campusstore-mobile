import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Category } from "@/data/categories";
import { colors } from "@/constants/theme";
type Props = { category: Category; onPress: (category: Category) => void };
export default function CategoryCard({ category, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        source={{ uri: category.image }}
        style={styles.image}
        accessibilityLabel={category.name}
      />
      <View style={styles.caption}>
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.arrow}>↗</Text>
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    width: "47%",
    flexGrow: 0,
    borderRadius: 17,
    overflow: "hidden",
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
  },
  pressed: { opacity: 0.7 },
  image: { width: "100%", aspectRatio: 1.54, resizeMode: "cover" },
  caption: { flexDirection: "row", alignItems: "center", padding: 13, gap: 5 },
  name: { flex: 1, fontWeight: "700", fontSize: 13, color: colors.ink },
  arrow: { fontSize: 19, color: colors.green },
});
