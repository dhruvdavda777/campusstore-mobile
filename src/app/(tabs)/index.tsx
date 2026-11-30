import { useRouter } from "expo-router";
import { useState } from "react";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";
export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topRow}>
          <View>
            <Text style={styles.brand}>
              CampusStore<Text style={styles.dot}>.</Text>
            </Text>
            <Text style={styles.location}>NORTH CAMPUS / STUDENT COMMONS</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>CS</Text>
          </View>
        </View>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>THE EVERYDAY CAMPUS EDIT</Text>
          <Text style={styles.heroTitle}>
            Small essentials.{"\n"}Big campus energy.
          </Text>
          <Text style={styles.heroCopy}>
            Ready for your next class, late-night study session, and everything
            in between.
          </Text>
          <View style={styles.heroFooter}>
            <Text style={styles.heroTag}>Picked for student life</Text>
            <Text style={styles.heroMark}>✳</Text>
          </View>
        </View>
        <View style={styles.searchRow}>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.search}
            placeholder="Search your campus essentials"
            placeholderTextColor={colors.muted}
            accessibilityLabel="Search campus essentials"
          />
          {searchQuery.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setSearchQuery("")}
              style={styles.clear}
            >
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>
        {searchQuery.trim().length > 0 && (
          <Text style={styles.preview}>
            Searching for: {searchQuery.trim()}
          </Text>
        )}
        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionLabel}>THE ESSENTIALS</Text>
        </View>
        <Text style={styles.intro}>
          A little something for every part of your day.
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
          <Text style={styles.noteTitle}>
            Good days start with the little things.
          </Text>
          <Text style={styles.noteCopy}>
            Your campus companion, from the first lecture to the last page.
          </Text>
        </View>
        <Text style={styles.footer}>MADE FOR CAMPUS. MADE FOR YOU.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    padding: 22,
    paddingBottom: 32,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
    gap: 12,
  },
  brand: {
    fontSize: 27,
    fontWeight: "800",
    letterSpacing: -1,
    color: colors.ink,
  },
  dot: { color: colors.green },
  location: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.1,
    color: colors.muted,
    marginTop: 6,
  },
  badge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.lime,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { fontWeight: "800", color: colors.green },
  hero: {
    backgroundColor: colors.green,
    borderRadius: 24,
    padding: 24,
    marginBottom: 22,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.6,
    color: colors.lime,
  },
  heroTitle: {
    fontSize: 33,
    lineHeight: 39,
    fontWeight: "800",
    letterSpacing: -1,
    color: colors.paper,
    marginTop: 15,
  },
  heroCopy: {
    fontSize: 14,
    lineHeight: 22,
    color: "#E0EADB",
    marginTop: 12,
    maxWidth: 360,
  },
  heroFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
  },
  heroTag: { fontSize: 11, fontWeight: "600", color: colors.lime },
  heroMark: { fontSize: 36, color: colors.lime },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 15,
    marginBottom: 12,
    paddingHorizontal: 14,
  },
  search: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 16,
    fontSize: 14,
    color: colors.ink,
  },
  clear: { padding: 12, minHeight: 44, justifyContent: "center" },
  clearText: { fontWeight: "700", fontSize: 12, color: colors.green },
  preview: { fontSize: 13, color: colors.muted, marginBottom: 10 },
  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: colors.ink,
  },
  sectionLabel: {
    fontSize: 9,
    letterSpacing: 1,
    color: colors.muted,
    fontWeight: "700",
  },
  intro: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.muted,
    marginTop: 7,
    marginBottom: 20,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  note: {
    backgroundColor: colors.peach,
    padding: 20,
    borderRadius: 18,
    marginTop: 26,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.ink,
    lineHeight: 23,
  },
  noteCopy: { fontSize: 13, lineHeight: 20, color: colors.muted, marginTop: 7 },
  footer: {
    fontSize: 9,
    letterSpacing: 1.6,
    textAlign: "center",
    color: colors.muted,
    marginTop: 28,
  },
});
