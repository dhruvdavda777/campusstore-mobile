import { Stack, useLocalSearchParams } from "expo-router";
import {
  Alert,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { categories } from "@/data/categories";
import { Product, products } from "@/data/products";
import EmptyState from "@/components/EmptyState";
import ProductCard from "@/components/ProductCard";
import { colors } from "@/constants/theme";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter(
    (product) => product.categoryId === id,
  );
  const handleAdd = (product: Product) => {
    const message = `Cart is coming soon! ${product.name} is a campus favourite.`;
    // React Native's Alert has no browser implementation.
    if (Platform.OS === "web") window.alert(`${product.name}\n\n${message}`);
    else Alert.alert(product.name, message);
  };
  return (
    <SafeAreaView style={styles.screen} edges={["left", "right", "bottom"]}>
      <Stack.Screen options={{ title: category?.name ?? "Category" }} />
      {category ? (
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.content}
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.eyebrow}>THE CAMPUS COLLECTION</Text>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.copy}>
                {categoryProducts.length} everyday essentials · picked for
                student life
              </Text>
            </View>
          }
          ListEmptyComponent={
            <EmptyState
              title="Fresh finds are on their way"
              message="This collection is taking shape. Explore another category while we stock these shelves."
            />
          }
        />
      ) : (
        <EmptyState
          title="Category not found"
          message="That campus collection does not exist. Head home to find your essentials."
        />
      )}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { flex: 1, width: "100%", maxWidth: 640, alignSelf: "center" },
  content: { padding: 22, paddingBottom: 32, flexGrow: 1 },
  header: { marginBottom: 24 },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: "700",
    color: colors.green,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.8,
    color: colors.ink,
    marginTop: 12,
  },
  copy: { fontSize: 13, lineHeight: 22, color: colors.muted, marginTop: 10 },
  row: { gap: 14, marginBottom: 14 },
  item: { flex: 1, maxWidth: "48%" },
});
