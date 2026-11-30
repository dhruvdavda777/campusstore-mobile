import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";
import { colors } from "@/constants/theme";
export default function ExploreScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>YOUR CAMPUS, CURATED</Text>
        <Text style={styles.title}>Find your everyday.</Text>
        <Text style={styles.copy}>
          From lecture halls to hostel rooms, explore the little things that
          make campus feel like home.
        </Text>
        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={(category) =>
                router.push({
                  pathname: "/category/[id]",
                  params: { id: category.id },
                })
              }
            />
          ))}
        </View>
        <View style={styles.note}>
          <Text style={styles.noteTitle}>A browse, a little inspiration.</Text>
          <Text style={styles.copy}>
            Everyday basics for your next lecture, study break, and fresh start.
            Find a collection that fits your day.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    padding: 22,
    paddingBottom: 32,
    maxWidth: 640,
    width: "100%",
    alignSelf: "center",
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: "700",
    color: colors.green,
    marginTop: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1,
    color: colors.ink,
    marginTop: 14,
  },
  copy: {
    fontSize: 14,
    lineHeight: 23,
    color: colors.muted,
    marginTop: 10,
    marginBottom: 22,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  note: {
    backgroundColor: colors.lime,
    borderRadius: 18,
    padding: 20,
    marginTop: 26,
  },
  noteTitle: { fontSize: 18, fontWeight: "700", color: colors.ink },
});
