import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "@/constants/theme";
type Props = { title: string; message: string };
export default function EmptyState({ title, message }: Props) {
  const router = useRouter();
  return (
    <View style={styles.box}>
      <Text style={styles.symbol}>✳</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.copy}>{message}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.replace("/")}
        style={styles.button}
      >
        <Text style={styles.label}>Browse categories</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    padding: 28,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 320,
  },
  symbol: { fontSize: 44, color: colors.green },
  title: {
    fontSize: 23,
    fontWeight: "700",
    color: colors.ink,
    textAlign: "center",
    marginTop: 18,
  },
  copy: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.muted,
    textAlign: "center",
    marginTop: 12,
    maxWidth: 320,
  },
  button: {
    backgroundColor: colors.green,
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 15,
    marginTop: 24,
  },
  label: { color: colors.paper, fontWeight: "700" },
});
