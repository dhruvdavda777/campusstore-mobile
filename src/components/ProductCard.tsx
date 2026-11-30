import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Product } from "@/data/products";
import { colors } from "@/constants/theme";
type Props = { product: Product; onAdd: (product: Product) => void };
export default function ProductCard({ product, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        accessibilityLabel={product.name}
      />
      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.name}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.actions}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => onAdd(product)}
            style={({ pressed }) => [styles.add, pressed && styles.pressed]}
          >
            <Text style={styles.addText}>ADD +</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    flex: 1,
    maxWidth: "100%",
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: colors.paper,
    borderColor: colors.line,
    borderWidth: 1,
  },
  image: { width: "100%", aspectRatio: 1.2, resizeMode: "cover" },
  body: { padding: 12, flex: 1 },
  name: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    color: colors.ink,
    minHeight: 40,
  },
  quantity: {
    fontSize: 11,
    lineHeight: 17,
    color: colors.muted,
    marginTop: 7,
    flex: 1,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
    marginTop: 13,
  },
  price: { fontSize: 18, fontWeight: "800", color: colors.ink },
  add: {
    minHeight: 44,
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: colors.lime,
  },
  addText: { fontSize: 11, fontWeight: "800", color: colors.green },
  pressed: { opacity: 0.6 },
});
